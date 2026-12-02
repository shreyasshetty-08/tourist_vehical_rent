"""
DriveEase - Python Full-Stack Database Manager (PostgreSQL, MySQL, MongoDB + Python JSON Store)
Dedicated PostgreSQL storage engine with automatic Python local JSON persistence fallback.
"""

import copy
import json
import os
import re
import time
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv

from .seed_data import CITY_DEFAULT_OWNERS, SHOPS_SEED, VEHICLES_SEED, USERS_SEED

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

DB_TYPE = os.getenv("DB_TYPE", "postgres").lower()
STORE_FILE = os.path.join(BASE_DIR, "data_store.json")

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


db_manager = DatabaseManager()
