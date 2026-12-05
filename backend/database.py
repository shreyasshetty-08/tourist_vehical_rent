"""
DriveEase - Python Full-Stack Database Manager (PostgreSQL, MySQL, MongoDB + Python JSON Store)
Dedicated PostgreSQL storage engine with automatic Python local JSON persistence fallback.
"""

import copy
import json
import os
import re
import secrets
import smtplib
import socket
import time
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from dotenv import load_dotenv

from .seed_data import CITY_DEFAULT_OWNERS, PROBLEMS_SEED, SHOPS_SEED, VEHICLES_SEED, USERS_SEED

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

DB_TYPE = os.getenv("DB_TYPE", "postgres").lower()
STORE_FILE = os.path.join(BASE_DIR, "data_store.json")
ADMIN_GMAIL_PATTERN = re.compile(r"^[a-zA-Z0-9._%+-]+\.admin@gmail\.com$", re.IGNORECASE)
CUSTOMER_GMAIL_PATTERN = re.compile(r"^[a-zA-Z0-9._%+-]+@gmail\.com$", re.IGNORECASE)
GSTIN_PATTERN = re.compile(r"^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$")

CITY_COORDS = {
    "goa": (15.5204, 73.8000),
    "delhi": (28.6139, 77.2090),
    "mumbai": (19.0760, 72.8777),
    "pondicherry": (11.9416, 79.8083),
    "bengaluru": (12.9716, 77.5946),
}

DEFAULT_OWNER_GSTINS = {
    "owner.goa@rentals.com": "30AABCU9603R1ZM",
    "owner.delhi@rentals.com": "07AABCU9603R1ZN",
    "owner.mumbai@rentals.com": "27AABCU9603R1ZO",
    "owner.pondicherry@rentals.com": "34AABCU9603R1ZP",
    "owner.bengaluru@rentals.com": "29AABCU9603R1ZQ",
}


def is_valid_admin_gmail(email: str | None) -> bool:
    return bool(email and ADMIN_GMAIL_PATTERN.match(email.strip()))


def is_valid_customer_gmail(email: str | None) -> bool:
    return bool(email and CUSTOMER_GMAIL_PATTERN.match(email.strip()))


def is_valid_gstin(gstin: str | None) -> bool:
    return bool(gstin and GSTIN_PATTERN.match(gstin.strip().upper()))

SEARCH_STOP_WORDS = {
    "i", "me", "my", "we", "you", "want", "need", "looking", "search", "find",
    "show", "give", "get", "book", "rent", "hire", "for", "a", "an", "the",
    "is", "are", "was", "were", "please", "pls", "any", "some", "with", "in",
    "on", "at", "of", "by", "to", "from", "and", "or", "can", "have", "having",
    "vehicle", "vehicles", "wheeler", "wheelers", "wheel",
}

SEARCH_ALIASES = {
    "scooties": "scooty",
    "scooter": "scooty",
    "scooters": "scooty",
    "bikes": "bike",
    "motorbikes": "bike",
    "motorbike": "bike",
    "motorcycles": "motorcycle",
    "cars": "car",
    "seaters": "seater",
    "2wheeler": "2w",
    "2wheelers": "2w",
    "twowheeler": "2w",
    "4wheeler": "4w",
    "4wheelers": "4w",
    "fourwheeler": "4w",
    "ev": "electric",
}


def damerau_levenshtein(a: str, b: str) -> int:
    m, n = len(a), len(b)
    if m == 0:
        return n
    if n == 0:
        return m
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            dp[i][j] = min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:
                dp[i][j] = min(dp[i][j], dp[i - 2][j - 2] + 1)
    return dp[m][n]


def phonetic_skeleton(word: str) -> str:
    w = re.sub(r"[^a-z0-9]", "", word.lower())
    if not w:
        return ""
    w = re.sub(r"ph", "f", w)
    w = re.sub(r"ck", "k", w)
    w = re.sub(r"qu", "kw", w)
    w = re.sub(r"c([eiy])", r"s\1", w)
    w = re.sub(r"[cq]", "k", w)
    w = w.replace("z", "s").replace("w", "v")
    w = re.sub(r"([a-z])\1+", r"\1", w)
    first = "a" if w[0] in "aeiou" else w[0]
    rest = re.sub(r"[aeiou]", "", w[1:])
    return first + rest


def normalize_token(token: str) -> str:
    t = re.sub(r"[^a-z0-9]", "", token.lower())
    if not t:
        return ""
    if t in SEARCH_ALIASES:
        return SEARCH_ALIASES[t]
    if len(t) > 3 and t.endswith("ies"):
        t = t[:-3] + "y"
    elif len(t) > 3 and t.endswith("es") and not t.endswith("sses"):
        t = t[:-2]
    elif len(t) > 3 and t.endswith("s") and not t.endswith("ss"):
        t = t[:-1]
    return SEARCH_ALIASES.get(t, t)


def score_vehicle_search(v: dict, raw_query: str) -> tuple[bool, int]:
    q = (raw_query or "").lower().strip()
    if not q:
        return True, 100

    cat_kw = (
        "2w two 2wheeler twowheeler motorcycle bike"
        if v.get("category") == "2w"
        else "4w four 4wheeler fourwheeler car sedan hatchback suv"
    )
    raw_name = v.get("name", "").lower()
    raw_text = f"{v.get('name', '')} {v.get('shopName', '')} {v.get('subcategory', '')} {v.get('specs', '')} {v.get('city', '')} {v.get('category', '')} {cat_kw}".lower()
    compact_text = re.sub(r"[^a-z0-9]", "", raw_text)

    if q in raw_name:
        return True, 120
    if q in v.get("shopName", "").lower() or q in v.get("subcategory", "").lower() or q in v.get("specs", "").lower():
        return True, 100

    q_norm = re.sub(r"\btwo\s*wheelers?\b|\b2\s*wheelers?\b", " 2w ", q)
    q_norm = re.sub(r"\bfour\s*wheelers?\b|\b4\s*wheelers?\b", " 4w ", q_norm)
    compact_q = re.sub(r"[^a-z0-9]", "", q_norm)
    if len(compact_q) >= 3 and compact_q in compact_text:
        return True, 90

    words = [normalize_token(w) for w in re.split(r"[^a-z0-9]+", raw_text) if w]
    words = [w for w in words if w]
    phonetics = [phonetic_skeleton(w) for w in words]

    raw_tokens = [t for t in re.split(r"[^a-z0-9]+", q_norm) if t]
    tokens = [normalize_token(t) for t in raw_tokens if t not in SEARCH_STOP_WORDS]
    tokens = [t for t in tokens if t]
    if not tokens:
        tokens = [normalize_token(t) for t in raw_tokens if t]
    if not tokens:
        return True, 50

    total_score = 0
    matched = 0
    for tok in tokens:
        best = 0
        if len(tok) >= 3:
            if tok in raw_name:
                best = 40
            elif tok in raw_text:
                best = 30
            elif tok in compact_text:
                best = 26
        elif tok in words:
            best = 35

        if best == 0 and len(tok) >= 3:
            tp = phonetic_skeleton(tok)
            for idx, w in enumerate(words):
                if w == tok:
                    best = max(best, 35)
                elif w.startswith(tok) or (len(tok) >= 4 and len(w) >= 4 and tok.startswith(w)):
                    best = max(best, 24)
                elif len(tp) >= 2 and tp == phonetics[idx] and abs(len(tok) - len(w)) <= 2:
                    best = max(best, 22)
                else:
                    max_dist = 1 if len(tok) <= 5 else (2 if len(tok) <= 8 else 3)
                    dist = damerau_levenshtein(tok, w)
                    if dist <= max_dist and (len(tok) >= 4 or tok[0] == w[0]):
                        best = max(best, 22 - dist * 4)
                    elif len(tp) >= 4 and len(phonetics[idx]) >= 4:
                        p_dist = damerau_levenshtein(tp, phonetics[idx])
                        if p_dist <= 1 and abs(len(tok) - len(w)) <= 3:
                            best = max(best, 18 - p_dist * 4)
                    elif len(tok) >= 4 and len(w) >= len(tok) and tok[0] == w[0]:
                        if damerau_levenshtein(tok, w[: len(tok)]) <= 1:
                            best = max(best, 15)

        if best > 0:
            matched += 1
            total_score += best

    req_matches = len(tokens) - 1 if len(tokens) >= 3 else len(tokens)
    if matched >= req_matches and matched > 0:
        return True, total_score + matched * 10
    return False, 0


class DatabaseManager:
    def __init__(self):
        self.db_type = "postgres" if DB_TYPE in ("postgres", "postgresql") else DB_TYPE
        self.is_connected = False
        self.pg_conn = None
        self.mysql_conn = None
        self.mongo_client = None
        self.mongo_db = None
        self._otp_store: dict[str, dict] = {}
        self._store = self._load_local_store()
        self._init_connection()

    def _default_owner_for_city(self, city: str) -> str:
        for c, email in CITY_DEFAULT_OWNERS.items():
            if c.lower() == (city or "").lower():
                return email
        return "owner.goa@rentals.com"

    def _load_local_store(self) -> dict:
        if os.path.exists(STORE_FILE):
            try:
                with open(STORE_FILE, "r", encoding="utf-8") as f:
                    data = json.load(f)
                if isinstance(data, dict) and "vehicles" in data and "shops" in data:
                    data.setdefault("bookings", [])
                    data.setdefault("users", copy.deepcopy(USERS_SEED))
                    if "problems" not in data:
                        data["problems"] = copy.deepcopy(PROBLEMS_SEED)
                    data.setdefault("account_statuses", {})
                    data.setdefault("owners_registry", {})
                    changed = False
                    veh_owner_map = {}
                    for v in data["vehicles"]:
                        if not v.get("ownerEmail"):
                            v["ownerEmail"] = self._default_owner_for_city(v.get("city", "Goa"))
                            changed = True
                        veh_owner_map[v["id"]] = v["ownerEmail"]
                    for b in data["bookings"]:
                        if not b.get("ownerEmail"):
                            b["ownerEmail"] = veh_owner_map.get(
                                b.get("vehicleId", ""),
                                self._default_owner_for_city(b.get("cityName", "Goa")),
                            )
                            changed = True
                    if changed:
                        self._save_local_store(data)
                    return data
            except Exception:
                pass
        data = {
            "shops": copy.deepcopy(SHOPS_SEED),
            "vehicles": copy.deepcopy(VEHICLES_SEED),
            "bookings": [],
            "users": copy.deepcopy(USERS_SEED),
            "problems": copy.deepcopy(PROBLEMS_SEED),
            "account_statuses": {},
            "owners_registry": {},
        }
        self._save_local_store(data)
        return data

    def _save_local_store(self, data: dict | None = None):
        target = data if data is not None else self._store
        try:
            with open(STORE_FILE, "w", encoding="utf-8") as f:
                json.dump(target, f, indent=2)
        except Exception as exc:
            print(f"Warning: could not persist data_store.json: {exc}")

    def _init_connection(self):
        if self.db_type == "postgres":
            try:
                import psycopg2
                from psycopg2.extras import RealDictCursor

                self.pg_conn = psycopg2.connect(
                    host=os.getenv("PG_HOST", "localhost"),
                    port=int(os.getenv("PG_PORT", 5432)),
                    user=os.getenv("PG_USER", "postgres"),
                    password=os.getenv("PG_PASSWORD", "postgres"),
                    database=os.getenv("PG_DATABASE", "rent_db"),
                    cursor_factory=RealDictCursor,
                    connect_timeout=2,
                )
                self.pg_conn.autocommit = True
                self.is_connected = True
                print(f"✅ Connected to PostgreSQL: {os.getenv('PG_DATABASE', 'rent_db')}")
            except Exception as e:
                print(f"ℹ️ PostgreSQL mode initialized ({os.getenv('PG_HOST', 'localhost')}:5432). Using Python persistent cache ({e})")
                self.is_connected = False

        elif self.db_type == "mysql":
            try:
                import pymysql

                self.mysql_conn = pymysql.connect(
                    host=os.getenv("MYSQL_HOST", "localhost"),
                    port=int(os.getenv("MYSQL_PORT", 3306)),
                    user=os.getenv("MYSQL_USER", "root"),
                    password=os.getenv("MYSQL_PASSWORD", ""),
                    database=os.getenv("MYSQL_DATABASE", "rent_db"),
                    cursorclass=pymysql.cursors.DictCursor,
                    autocommit=True,
                )
                self.is_connected = True
                print(f"✅ Connected to MySQL: {os.getenv('MYSQL_DATABASE', 'rent_db')}")
            except Exception as e:
                print(f"ℹ️ MySQL mode initialized. Using Python persistent cache ({e})")
                self.is_connected = False

        elif self.db_type == "mongodb":
            try:
                from pymongo import MongoClient

                uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
                self.mongo_client = MongoClient(uri, serverSelectionTimeoutMS=2000)
                self.mongo_client.admin.command("ping")
                self.mongo_db = self.mongo_client[os.getenv("MONGO_DB_NAME", "rent_db")]
                self.is_connected = True
                print(f"✅ Connected to MongoDB: {os.getenv('MONGO_DB_NAME', 'rent_db')}")
            except Exception as e:
                print(f"ℹ️ MongoDB mode initialized. Using Python persistent cache ({e})")
                self.is_connected = False

    def get_status(self) -> dict:
        display_type = "PostgreSQL" if self.db_type == "postgres" else self.db_type.upper()
        return {
            "status": "online",
            "backend": "Python (FastAPI)",
            "db_type": self.db_type,
            "connected": self.is_connected,
            "mode": f"{display_type} Live" if self.is_connected else f"{display_type} Ready (Python Store Active)",
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }

    # --- SHOPS ---
    def get_shops(self, city: str | None = None) -> list[dict]:
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    if city:
                        cur.execute("SELECT * FROM shops WHERE LOWER(city) = LOWER(%s)", (city,))
                    else:
                        cur.execute("SELECT * FROM shops")
                    return [dict(r) for r in cur.fetchall()]
            except Exception:
                pass
        shops = self._store["shops"]
        if city:
            return [s for s in shops if s["city"].lower() == city.lower()]
        return shops

    # --- VEHICLES ---
    def get_vehicles(
        self,
        city: str | None = None,
        category: str | None = None,
        subcategory: str | None = None,
        max_price: int | None = None,
        search: str | None = None,
        owner_email: str | None = None,
    ) -> list[dict]:
        items = None
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    cur.execute("SELECT * FROM vehicles ORDER BY price ASC")
                    rows = cur.fetchall()
                    items = [
                        {
                            "id": r["id"],
                            "name": r["name"],
                            "category": r["category"],
                            "subcategory": r["subcategory"],
                            "city": r["city"],
                            "ownerEmail": r.get("owner_email") or self._default_owner_for_city(r["city"]),
                            "shopId": r["shop_id"],
                            "shopName": r["shop_name"],
                            "price": r["price"],
                            "specs": r["specs"],
                            "image": r["image"],
                            "available": r["available"],
                        }
                        for r in rows
                    ]
            except Exception:
                items = None

        if items is None:
            items = self._store["vehicles"]

        scored = []
        for v in items:
            if city and v["city"].lower() != city.lower():
                continue
            v_owner = (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower()
            if owner_email and v_owner != owner_email.lower():
                continue
            if category and category != "all" and v["category"] != category:
                continue
            if subcategory and subcategory != "all" and v["subcategory"] != subcategory:
                continue
            if max_price is not None and v["price"] > max_price:
                continue
            ok, sc = score_vehicle_search(v, search or "")
            if ok:
                scored.append((sc, v))

        if search and search.strip():
            scored.sort(key=lambda x: x[0], reverse=True)
        return [v for _, v in scored]

    def add_vehicle(self, veh: dict) -> dict:
        city = veh["city"]
        owner_email = (veh.get("ownerEmail") or veh.get("owner_email") or self._default_owner_for_city(city)).lower()
        new_veh = {
            "id": veh.get("id") or f"v-{int(time.time() * 1000)}",
            "name": veh["name"],
            "category": veh["category"],
            "subcategory": veh["subcategory"],
            "city": city,
            "ownerEmail": owner_email,
            "shopId": veh.get("shopId") or veh.get("shop_id", ""),
            "shopName": veh.get("shopName") or veh.get("shop_name", ""),
            "price": int(veh["price"]),
            "specs": veh["specs"],
            "image": veh.get("image", ""),
            "available": bool(veh.get("available", True)),
        }
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    cur.execute(
                        """
                        INSERT INTO vehicles (id, name, category, subcategory, city, owner_email, shop_id, shop_name, price, specs, image, available)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                        ON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price, available = EXCLUDED.available
                        """,
                        (
                            new_veh["id"], new_veh["name"], new_veh["category"], new_veh["subcategory"],
                            new_veh["city"], new_veh["ownerEmail"], new_veh["shopId"], new_veh["shopName"],
                            new_veh["price"], new_veh["specs"], new_veh["image"], new_veh["available"],
                        ),
                    )
            except Exception:
                pass
        self._store["vehicles"].insert(0, new_veh)
        self._save_local_store()
        return new_veh

    def update_vehicle(
        self,
        veh_id: str,
        price: int | None = None,
        available: bool | None = None,
        owner_email: str | None = None,
    ) -> dict | None:
        target = None
        for v in self._store["vehicles"]:
            if v["id"] == veh_id:
                v_owner = (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower()
                if owner_email and v_owner != owner_email.lower():
                    raise PermissionError("Not authorized to modify another owner's vehicle")
                if price is not None:
                    v["price"] = int(price)
                if available is not None:
                    v["available"] = bool(available)
                target = v
                break
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    if price is not None:
                        cur.execute("UPDATE vehicles SET price = %s WHERE id = %s", (int(price), veh_id))
                    if available is not None:
                        cur.execute("UPDATE vehicles SET available = %s WHERE id = %s", (bool(available), veh_id))
            except Exception:
                pass
        if target:
            self._save_local_store()
        return target

    def delete_vehicle(self, veh_id: str, owner_email: str | None = None):
        for v in self._store["vehicles"]:
            if v["id"] == veh_id:
                v_owner = (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower()
                if owner_email and v_owner != owner_email.lower():
                    raise PermissionError("Not authorized to delete another owner's vehicle")
                break
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    cur.execute("DELETE FROM vehicles WHERE id = %s", (veh_id,))
            except Exception:
                pass
        self._store["vehicles"] = [v for v in self._store["vehicles"] if v["id"] != veh_id]
        self._save_local_store()

    # --- BOOKINGS ---
    def get_bookings(
        self,
        user_email: str | None = None,
        city: str | None = None,
        owner_email: str | None = None,
    ) -> list[dict]:
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    query = "SELECT * FROM bookings WHERE 1=1"
                    params = []
                    if user_email:
                        query += " AND LOWER(customer_email) = LOWER(%s)"
                        params.append(user_email)
                    if owner_email:
                        query += " AND LOWER(owner_email) = LOWER(%s)"
                        params.append(owner_email)
                    if city:
                        query += " AND LOWER(city) = LOWER(%s)"
                        params.append(city)
                    query += " ORDER BY booking_time DESC"
                    cur.execute(query, tuple(params))
                    return [
                        {
                            "id": r["booking_code"],
                            "vehicleId": r["vehicle_id"],
                            "vehicleName": r["vehicle_name"],
                            "vehicleCategory": r["vehicle_category"],
                            "customerEmail": r["customer_email"],
                            "customerName": r["customer_name"],
                            "customerPhone": r["customer_phone"],
                            "ownerEmail": r.get("owner_email") or self._default_owner_for_city(r["city"]),
                            "cityName": r["city"],
                            "shopId": r["shop_id"],
                            "shopName": r["shop_name"],
                            "pricePerDay": r["price_per_day"],
                            "days": r["days"],
                            "totalPrice": r["total_price"],
                            "bookingTime": r["booking_time"].isoformat() if hasattr(r["booking_time"], "isoformat") else r["booking_time"],
                            "status": r["status"],
                        }
                        for r in cur.fetchall()
                    ]
            except Exception:
                pass

        veh_owner_map = {
            v["id"]: (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower()
            for v in self._store["vehicles"]
        }
        items = self._store["bookings"]
        filtered = []
        for b in items:
            if user_email and b.get("customerEmail", "").lower() != user_email.lower():
                continue
            if city and b.get("cityName", "").lower() != city.lower():
                continue
            b_owner = (
                b.get("ownerEmail")
                or veh_owner_map.get(b.get("vehicleId", ""), self._default_owner_for_city(b.get("cityName", "Goa")))
            ).lower()
            if owner_email and b_owner != owner_email.lower():
                continue
            filtered.append(b)
        return filtered

    def create_booking(self, booking: dict) -> dict:
        now = datetime.now(timezone.utc)
        vehicle_id = booking.get("vehicleId", "")
        matched_vehicle = next((v for v in self._store["vehicles"] if v["id"] == vehicle_id), None)
        city_name = (matched_vehicle["city"] if matched_vehicle else booking.get("cityName", "Goa"))
        owner_email = (
            (matched_vehicle.get("ownerEmail") if matched_vehicle else None)
            or booking.get("ownerEmail")
            or self._default_owner_for_city(city_name)
        ).lower()

        entry = {
            "id": booking.get("id") or f"BK{int(time.time() * 1000)}",
            "vehicleId": vehicle_id,
            "vehicleName": booking.get("vehicleName", ""),
            "vehicleImage": booking.get("vehicleImage", ""),
            "vehicleCategory": booking.get("vehicleCategory", "2w"),
            "customerEmail": booking.get("customerEmail", ""),
            "customerName": booking.get("customerName", ""),
            "customerPhone": booking.get("customerPhone", ""),
            "dlNumber": booking.get("dlNumber", ""),
            "aadharNumber": booking.get("aadharNumber", ""),
            "ownerEmail": owner_email,
            "cityName": city_name,
            "shopId": booking.get("shopId", ""),
            "shopName": booking.get("shopName", ""),
            "pricePerDay": int(booking.get("pricePerDay", 0)),
            "bookingTime": booking.get("bookingTime") or now.isoformat(),
            "status": booking.get("status") or "Pending Pickup",
        }
        if self.is_connected and self.db_type == "postgres":
            try:
                expiry = now + timedelta(minutes=30)
                with self.pg_conn.cursor() as cur:
                    cur.execute(
                        """
                        INSERT INTO bookings (booking_code, vehicle_id, vehicle_name, vehicle_category, customer_email, customer_name, customer_phone, owner_email, city, shop_id, shop_name, price_per_day, days, total_price, booking_time, expiry_time, status)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NOW(), %s, %s)
                        ON CONFLICT (booking_code) DO NOTHING
                        """,
                        (
                            entry["id"], entry["vehicleId"], entry["vehicleName"], entry["vehicleCategory"],
                            entry["customerEmail"], entry["customerName"], entry["customerPhone"],
                            entry["ownerEmail"], entry["cityName"], entry["shopId"], entry["shopName"],
                            entry["pricePerDay"], 1, entry["pricePerDay"], expiry, entry["status"],
                        ),
                    )
            except Exception:
                pass

        self._store["bookings"].insert(0, entry)
        self._save_local_store()
        return entry

    def update_booking_status(self, booking_id: str, status: str, owner_email: str | None = None) -> dict | None:
        target = None
        for b in self._store["bookings"]:
            if b["id"] == booking_id:
                b_owner = (b.get("ownerEmail") or self._default_owner_for_city(b.get("cityName", "Goa"))).lower()
                if owner_email and b_owner != owner_email.lower():
                    raise PermissionError("Not authorized to manage another owner's booking")
                b["status"] = status
                target = b
                break
        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    cur.execute("UPDATE bookings SET status = %s WHERE booking_code = %s", (status, booking_id))
            except Exception:
                pass
        if target:
            self._save_local_store()
        return target

    def get_stats(self, city: str = "Goa", owner_email: str | None = None) -> dict:
        vehicles = self.get_vehicles(city=city, owner_email=owner_email)
        bookings = self.get_bookings(city=city, owner_email=owner_email)
        revenue = sum(b.get("pricePerDay", 0) for b in bookings if b.get("status") != "Cancelled (No-Show)")
        return {
            "totalFleet": len(vehicles),
            "availableCount": sum(1 for v in vehicles if v.get("available")),
            "activeBookings": sum(1 for b in bookings if b.get("status") == "Pending Pickup"),
            "totalRevenue": revenue,
            "backend": "Python (FastAPI)",
            "db_type": self.db_type,
            "db_connected": self.is_connected,
        }

    # --- CUSTOMER GMAIL OTP VERIFICATION ---
    def _check_gmail_mx(self, email: str) -> bool:
        if not is_valid_customer_gmail(email):
            return False
        try:
            # Verify Google Gmail mail server DNS responsiveness when network is present
            socket.getaddrinfo("gmail-smtp-in.l.google.com", 25, type=socket.SOCK_STREAM)
            return True
        except Exception:
            # Allow syntax-validated @gmail.com cleanly if offline
            return True

    def send_customer_otp(self, email: str) -> dict:
        clean_email = (email or "").strip().lower()
        if not self._check_gmail_mx(clean_email):
            raise ValueError("Please enter a valid @gmail.com address.")

        status = self.get_account_status(clean_email)
        if status in ("Blocked", "Suspended", "Removed"):
            raise PermissionError("This customer account is restricted by Administrator.")

        otp_code = f"{secrets.randbelow(900000) + 100000}"
        self._otp_store[clean_email] = {
            "otp": otp_code,
            "expires_at": time.time() + 300,
            "attempts": 0,
        }

        smtp_email = os.getenv("SMTP_EMAIL", "").strip()
        smtp_password = os.getenv("SMTP_APP_PASSWORD", "").strip()
        if smtp_email and smtp_password:
            try:
                msg = EmailMessage()
                msg["Subject"] = "DriveEase Customer Verification OTP"
                msg["From"] = smtp_email
                msg["To"] = clean_email
                msg.set_content(
                    f"Hello,\n\nYour DriveEase Gmail verification OTP is: {otp_code}\n"
                    f"This code expires in 5 minutes.\n\nDriveEase Security"
                )
                with smtplib.SMTP("smtp.gmail.com", 587, timeout=6) as server:
                    server.starttls()
                    server.login(smtp_email, smtp_password)
                    server.send_message(msg)
                return {
                    "success": True,
                    "email": clean_email,
                    "delivery_mode": "smtp_gmail",
                    "message": f"6-digit OTP sent to {clean_email}",
                }
            except Exception as exc:
                print(f"SMTP dispatch fallback for {clean_email}: {exc}")

        return {
            "success": True,
            "email": clean_email,
            "delivery_mode": "demo_gmail",
            "demo_otp": otp_code,
            "message": f"OTP generated for {clean_email} (Demo Gmail Relay)",
        }

    def verify_customer_otp(self, email: str, otp: str) -> dict:
        clean_email = (email or "").strip().lower()
        clean_otp = (otp or "").strip()
        record = self._otp_store.get(clean_email)
        if not record:
            raise ValueError("No OTP was sent to this Gmail. Please click Send OTP first.")
        if time.time() > record["expires_at"]:
            self._otp_store.pop(clean_email, None)
            raise ValueError("OTP expired. Please request a new OTP.")
        if record["attempts"] >= 5:
            self._otp_store.pop(clean_email, None)
            raise PermissionError("Too many wrong OTP attempts. Request a new OTP.")
        if record["otp"] != clean_otp:
            record["attempts"] += 1
            raise ValueError("Invalid OTP code. Please check your Gmail OTP and try again.")
        self._otp_store.pop(clean_email, None)
        return {"verified": True, "email": clean_email}

    # --- OWNER SHOP REGISTRATION & GSTIN VERIFICATION ---
    def register_owner_shop(self, payload: dict) -> dict:
        email = (payload.get("email") or "").strip().lower()
        city = (payload.get("city") or "").strip()
        shop_name = (payload.get("shopName") or "").strip()
        shop_place = (payload.get("shopPlace") or "").strip()
        gstin = (payload.get("gstin") or "").strip().upper()

        if not email or "@" not in email:
            raise ValueError("Valid Owner Email is required.")
        if self.get_account_status(email) in ("Blocked", "Suspended", "Removed"):
            raise PermissionError("Owner account has been removed or suspended by Administrator.")
        if not is_valid_gstin(gstin):
            raise ValueError("Invalid 15-character GSTIN format (e.g., 30AABCU9603R1ZM).")
        if not city or not shop_name or not shop_place:
            raise ValueError("City, Shop Name, and Shop Place are required to add your shop.")

        city_title = city.title() if city.lower() in CITY_COORDS else city
        if city.lower() == "bengaluru" or city.lower() == "bangalore":
            city_title = "Bengaluru"

        shops = self._store.setdefault("shops", [])
        existing_shop = next(
            (
                s for s in shops
                if (s.get("ownerEmail", "").lower() == email or s.get("name", "").lower() == shop_name.lower())
                and s.get("city", "").lower() == city_title.lower()
            ),
            None,
        )

        lat, lng = CITY_COORDS.get(city_title.lower(), (20.5937, 78.9629))
        if existing_shop:
            existing_shop["name"] = shop_name
            existing_shop["address"] = shop_place
            existing_shop["gstin"] = gstin
            existing_shop["ownerEmail"] = email
            shop_entry = existing_shop
        else:
            shop_id = f"shop-custom-{int(time.time() * 1000)}"
            shop_entry = {
                "id": shop_id,
                "city": city_title,
                "name": shop_name,
                "address": shop_place,
                "lat": lat,
                "lng": lng,
                "phone": payload.get("phone") or "+91 98000 00000",
                "ownerEmail": email,
                "gstin": gstin,
            }
            shops.append(shop_entry)

        is_default_owner = email in {v.lower() for v in CITY_DEFAULT_OWNERS.values()}
        registry = self._store.setdefault("owners_registry", {})
        registry[email] = {
            "email": email,
            "city": city_title,
            "shopId": shop_entry["id"],
            "shopName": shop_name,
            "shopPlace": shop_place,
            "gstin": gstin,
            "isNewOwner": not is_default_owner,
            "registeredAt": registry.get(email, {}).get("registeredAt") or datetime.now(timezone.utc).isoformat(),
        }
        self._save_local_store()
        return {"owner": registry[email], "shop": shop_entry}

    # --- ADMINISTRATOR CONTROL, CONNECTIONS & PROBLEM SOLVING ---
    def _require_admin(self, admin_email: str | None):
        if not is_valid_admin_gmail(admin_email):
            raise PermissionError("Administrator access denied: unauthorized Gmail account.")

    def get_account_status(self, email: str) -> str:
        statuses = self._store.setdefault("account_statuses", {})
        return statuses.get((email or "").strip().lower(), "Active")

    def create_problem(self, payload: dict) -> dict:
        now = datetime.now(timezone.utc).isoformat()
        prob = {
            "id": payload.get("id") or f"PROB-{int(time.time() * 1000) % 100000}",
            "reportedByEmail": (payload.get("reportedByEmail") or "").strip().lower(),
            "reportedByRole": payload.get("reportedByRole") or "user",
            "city": payload.get("city") or "Goa",
            "category": payload.get("category") or "General Issue",
            "subject": (payload.get("subject") or "Reported Issue").strip(),
            "description": (payload.get("description") or "").strip(),
            "bookingId": (payload.get("bookingId") or "").strip(),
            "vehicleId": (payload.get("vehicleId") or "").strip(),
            "status": "Open",
            "resolutionNote": "",
            "resolvedBy": "",
            "createdAt": now,
        }
        self._store.setdefault("problems", []).insert(0, prob)
        self._save_local_store()
        return prob

    def get_admin_overview(self, admin_email: str) -> dict:
        self._require_admin(admin_email)
        vehicles = self._store.get("vehicles", [])
        bookings = self._store.get("bookings", [])
        shops = self._store.get("shops", [])
        statuses = self._store.setdefault("account_statuses", {})
        problems = self._store.setdefault("problems", [])
        registry = self._store.setdefault("owners_registry", {})

        # Build Owner directory & connection stats
        owners_map: dict[str, dict] = {}
        for city, email in CITY_DEFAULT_OWNERS.items():
            key = email.lower()
            if statuses.get(key) == "Removed":
                continue
            reg = registry.get(key, {})
            owners_map[key] = {
                "email": key,
                "city": reg.get("city", city),
                "shopName": reg.get("shopName", f"{city} Primary Hub"),
                "shopPlace": reg.get("shopPlace", city),
                "gstin": reg.get("gstin", DEFAULT_OWNER_GSTINS.get(key, "")),
                "isNewOwner": bool(reg.get("isNewOwner", False)),
                "registeredAt": reg.get("registeredAt", ""),
                "vehiclesCount": 0,
                "availableCount": 0,
                "bookingsCount": 0,
                "connectedCustomers": set(),
                "revenue": 0,
                "status": statuses.get(key, "Active"),
            }

        for reg_email, reg in registry.items():
            key = reg_email.lower()
            if statuses.get(key) == "Removed":
                continue
            if key not in owners_map:
                owners_map[key] = {
                    "email": key,
                    "city": reg.get("city", "Goa"),
                    "shopName": reg.get("shopName", "Custom Hub"),
                    "shopPlace": reg.get("shopPlace", reg.get("city", "")),
                    "gstin": reg.get("gstin", ""),
                    "isNewOwner": bool(reg.get("isNewOwner", True)),
                    "registeredAt": reg.get("registeredAt", ""),
                    "vehiclesCount": 0,
                    "availableCount": 0,
                    "bookingsCount": 0,
                    "connectedCustomers": set(),
                    "revenue": 0,
                    "status": statuses.get(key, "Active"),
                }

        for v in vehicles:
            o_mail = (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower()
            if statuses.get(o_mail) == "Removed":
                continue
            if o_mail not in owners_map:
                reg = registry.get(o_mail, {})
                owners_map[o_mail] = {
                    "email": o_mail,
                    "city": v.get("city", "Goa"),
                    "shopName": reg.get("shopName", v.get("shopName", "")),
                    "shopPlace": reg.get("shopPlace", v.get("city", "")),
                    "gstin": reg.get("gstin", DEFAULT_OWNER_GSTINS.get(o_mail, "")),
                    "isNewOwner": bool(reg.get("isNewOwner", True)),
                    "registeredAt": reg.get("registeredAt", ""),
                    "vehiclesCount": 0,
                    "availableCount": 0,
                    "bookingsCount": 0,
                    "connectedCustomers": set(),
                    "revenue": 0,
                    "status": statuses.get(o_mail, "Active"),
                }
            owners_map[o_mail]["vehiclesCount"] += 1
            if v.get("available"):
                owners_map[o_mail]["availableCount"] += 1

        # Build Customer directory & connection stats
        customers_map: dict[str, dict] = {
            "demo.renter@gmail.com": {
                "email": "demo.renter@gmail.com",
                "name": "Demo Customer",
                "city": "Goa",
                "bookingsCount": 0,
                "connectedOwners": set(),
                "totalSpend": 0,
                "status": statuses.get("demo.renter@gmail.com", "Active"),
            }
        }

        connections = []
        for b in bookings:
            c_mail = (b.get("customerEmail") or "").lower()
            o_mail = (b.get("ownerEmail") or self._default_owner_for_city(b.get("cityName", "Goa"))).lower()
            if o_mail in owners_map:
                owners_map[o_mail]["bookingsCount"] += 1
                if c_mail:
                    owners_map[o_mail]["connectedCustomers"].add(c_mail)
                if b.get("status") != "Cancelled (No-Show)" and "Cancelled" not in b.get("status", ""):
                    owners_map[o_mail]["revenue"] += int(b.get("pricePerDay", 0))

            if c_mail:
                if c_mail not in customers_map:
                    customers_map[c_mail] = {
                        "email": c_mail,
                        "name": b.get("customerName", c_mail.split("@")[0]),
                        "city": b.get("cityName", "Goa"),
                        "bookingsCount": 0,
                        "connectedOwners": set(),
                        "totalSpend": 0,
                        "status": statuses.get(c_mail, "Active"),
                    }
                customers_map[c_mail]["bookingsCount"] += 1
                customers_map[c_mail]["connectedOwners"].add(o_mail)
                if "Cancelled" not in b.get("status", ""):
                    customers_map[c_mail]["totalSpend"] += int(b.get("pricePerDay", 0))

            connections.append({
                "bookingId": b.get("id"),
                "customerEmail": c_mail,
                "customerName": b.get("customerName", ""),
                "customerPhone": b.get("customerPhone", ""),
                "vehicleId": b.get("vehicleId", ""),
                "vehicleName": b.get("vehicleName", ""),
                "city": b.get("cityName", ""),
                "shopName": b.get("shopName", ""),
                "ownerEmail": o_mail,
                "pricePerDay": b.get("pricePerDay", 0),
                "status": b.get("status", "Pending Pickup"),
                "bookingTime": b.get("bookingTime", ""),
            })

        owners_list = [
            {**o, "connectedCustomersCount": len(o["connectedCustomers"]), "connectedCustomers": sorted(o["connectedCustomers"])}
            for o in owners_map.values()
        ]
        # Sort newly registered owners first so Admin spots them immediately
        owners_list.sort(key=lambda o: (not o.get("isNewOwner", False), o.get("city", "")))

        customers_list = [
            {**c, "connectedOwnersCount": len(c["connectedOwners"]), "connectedOwners": sorted(c["connectedOwners"])}
            for c in customers_map.values()
        ]

        return {
            "adminEmail": admin_email.strip().lower(),
            "owners": owners_list,
            "customers": customers_list,
            "connections": connections,
            "vehicles": vehicles,
            "bookings": bookings,
            "shops": shops,
            "problems": problems,
            "summary": {
                "totalOwners": len(owners_list),
                "newOwnersCount": sum(1 for o in owners_list if o.get("isNewOwner")),
                "totalCustomers": len(customers_list),
                "totalVehicles": len(vehicles),
                "totalBookings": len(bookings),
                "openProblems": sum(1 for p in problems if p.get("status") != "Resolved"),
                "totalRevenue": sum(o["revenue"] for o in owners_list),
            },
        }

    def remove_owner(self, admin_email: str, target_owner_email: str) -> dict:
        self._require_admin(admin_email)
        key = (target_owner_email or "").strip().lower()
        if not key:
            raise ValueError("Target owner email is required")

        # Mark owner permanently removed so unauthorized owner cannot re-login
        self._store.setdefault("account_statuses", {})[key] = "Removed"
        self._store.setdefault("owners_registry", {}).pop(key, None)

        # Remove shops & vehicles owned by unauthorized owner
        removed_vehicles = [
            v["id"] for v in self._store.get("vehicles", [])
            if (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower() == key
        ]
        self._store["vehicles"] = [
            v for v in self._store.get("vehicles", [])
            if (v.get("ownerEmail") or self._default_owner_for_city(v.get("city", "Goa"))).lower() != key
        ]
        self._store["shops"] = [
            s for s in self._store.get("shops", [])
            if (s.get("ownerEmail") or "").lower() != key
        ]
        for b in self._store.get("bookings", []):
            b_owner = (b.get("ownerEmail") or self._default_owner_for_city(b.get("cityName", "Goa"))).lower()
            if b_owner == key and b.get("status") == "Pending Pickup":
                b["status"] = "Cancelled (Unauthorized Owner Removed)"

        if self.is_connected and self.db_type == "postgres":
            try:
                with self.pg_conn.cursor() as cur:
                    cur.execute("DELETE FROM vehicles WHERE LOWER(owner_email) = LOWER(%s)", (key,))
            except Exception:
                pass

        self._save_local_store()
        return {"removedOwner": key, "removedVehicles": len(removed_vehicles)}

    def control_account(self, admin_email: str, target_email: str, status: str) -> dict:
        self._require_admin(admin_email)
        key = (target_email or "").strip().lower()
        if not key:
            raise ValueError("Target account email is required")
        self._store.setdefault("account_statuses", {})[key] = status
        self._save_local_store()
        return {"email": key, "status": status}

    def solve_problem(
        self,
        admin_email: str,
        problem_id: str,
        resolution_note: str,
        action: str = "mark_resolved",
    ) -> dict | None:
        self._require_admin(admin_email)
        problems = self._store.setdefault("problems", [])
        target = next((p for p in problems if p.get("id") == problem_id), None)
        if not target:
            return None

        target["status"] = "Resolved"
        target["resolutionNote"] = resolution_note.strip() or f"Resolved by Administrator ({admin_email})"
        target["resolvedBy"] = admin_email.strip().lower()
        target["resolvedAt"] = datetime.now(timezone.utc).isoformat()

        # Execute admin corrective permission actions if requested
        if action == "release_vehicle_cancel_booking":
            if target.get("bookingId"):
                self.update_booking_status(target["bookingId"], "Cancelled (Admin Resolved)")
            if target.get("vehicleId"):
                self.update_vehicle(target["vehicleId"], available=True)
        elif action == "complete_booking" and target.get("bookingId"):
            self.update_booking_status(target["bookingId"], "Completed")
        elif action == "release_vehicle" and target.get("vehicleId"):
            self.update_vehicle(target["vehicleId"], available=True)

        self._save_local_store()
        return target

    def admin_override_booking(self, admin_email: str, booking_id: str, status: str) -> dict | None:
        self._require_admin(admin_email)
        return self.update_booking_status(booking_id, status)

    def admin_override_vehicle(
        self,
        admin_email: str,
        vehicle_id: str,
        price: int | None = None,
        available: bool | None = None,
    ) -> dict | None:
        self._require_admin(admin_email)
        return self.update_vehicle(vehicle_id, price=price, available=available)


db_manager = DatabaseManager()
