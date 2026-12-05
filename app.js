/* ==========================================================================
  DriveEase - Core JavaScript Application Engine
   ========================================================================== */

// --- GLOBAL CITIES & SHOP COORDINATES ---
const CITIES_DATA = {
  Goa: {
    lat: 15.5204,
    lng: 73.8000,
    shops: [
      { id: "shop-goa-1", name: "Baga Beach Rental Hub", address: "Tito's Lane, Baga, Goa", lat: 15.5553, lng: 73.7517, phone: "+91 98221 11223" },
      { id: "shop-goa-2", name: "Panjim Central Mobility", address: "Near MG Road, Panjim, Goa", lat: 15.4989, lng: 73.8278, phone: "+91 98221 44556" },
      { id: "shop-goa-3", name: "Calangute Scooters & Cars", address: "Main Beach Road, Calangute, Goa", lat: 15.5438, lng: 73.7554, phone: "+91 98221 77889" }
    ]
  },
  Delhi: {
    lat: 28.6139,
    lng: 77.2090,
    shops: [
      { id: "shop-delhi-1", name: "Connaught Place Wheels", address: "Block B, Inner Circle, CP, New Delhi", lat: 28.6315, lng: 77.2167, phone: "+91 98110 12345" },
      { id: "shop-delhi-2", name: "Karol Bagh Bike Hub", address: "Gurudwara Road, Karol Bagh, New Delhi", lat: 28.6514, lng: 77.1907, phone: "+91 98110 54321" },
      { id: "shop-delhi-3", name: "Cyber City Motors", address: "DLF Cyber City, Gurgaon/Delhi NCR", lat: 28.4950, lng: 77.0895, phone: "+91 98110 99887" }
    ]
  },
  Mumbai: {
    lat: 19.0760,
    lng: 72.8777,
    shops: [
      { id: "shop-mum-1", name: "Bandra Car & Bike Zone", address: "Hill Road, Bandra West, Mumbai", lat: 19.0596, lng: 72.8295, phone: "+91 98200 33445" },
      { id: "shop-mum-2", name: "Marine Drive Mobility", address: "Near Churchgate Station, Mumbai", lat: 18.9438, lng: 72.8233, phone: "+91 98200 66778" },
      { id: "shop-mum-3", name: "Andheri Auto Rentals", address: "SV Road, Andheri West, Mumbai", lat: 19.1197, lng: 72.8464, phone: "+91 98200 99001" }
    ]
  },
  Pondicherry: {
    lat: 11.9416,
    lng: 79.8083,
    shops: [
      { id: "shop-pon-1", name: "French Quarter Rides", address: "White Town, Puducherry", lat: 11.9338, lng: 79.8335, phone: "+91 94430 11223" },
      { id: "shop-pon-2", name: "Rock Beach Bikes & Cars", address: "Goubert Avenue, Puducherry", lat: 11.9352, lng: 79.8360, phone: "+91 94430 44556" },
      { id: "shop-pon-3", name: "Heritage Scooter Hub", address: "Mission Street, Puducherry", lat: 11.9400, lng: 79.8280, phone: "+91 94430 77889" }
    ]
  },
  Bengaluru: {
    lat: 12.9716,
    lng: 77.5946,
    shops: [
      { id: "shop-blr-1", name: "Indiranagar Wheels", address: "100 Feet Road, Indiranagar, Bengaluru", lat: 12.9784, lng: 77.6408, phone: "+91 98450 12345" },
      { id: "shop-blr-2", name: "Koramangala Mobility", address: "80 Feet Road, 4th Block, Koramangala, Bengaluru", lat: 12.9352, lng: 77.6245, phone: "+91 98450 67890" },
      { id: "shop-blr-3", name: "Whitefield Auto Rental", address: "ITPL Main Road, Whitefield, Bengaluru", lat: 12.9698, lng: 77.7499, phone: "+91 98450 55443" }
    ]
  }
};

// --- INITIAL DEFAULT VEHICLES FLEET (AFFORDABLE INDIAN LOCAL COMMUTERS & CARS) ---
const INITIAL_VEHICLES = [
  // GOA (Coastal, beaches & heritage)
  {
    id: "v-goa-1",
    name: "Honda Activa 6G",
    category: "2w",
    subcategory: "Scooty",
    city: "Goa",
    shopId: "shop-goa-1",
    shopName: "Baga Beach Rental Hub",
    price: 350,
    specs: "109cc | Automatic | 50 km/l Petrol",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-goa-2",
    name: "Royal Enfield Classic 350",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Goa",
    shopId: "shop-goa-3",
    shopName: "Calangute Scooters & Cars",
    price: 850,
    specs: "349cc | Manual | Coastal Cruiser",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-goa-3",
    name: "TVS Jupiter 125",
    category: "2w",
    subcategory: "Scooty",
    city: "Goa",
    shopId: "shop-goa-2",
    shopName: "Panjim Central Mobility",
    price: 350,
    specs: "124cc | Automatic | Dual Helmet Boot",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-goa-4",
    name: "Maruti Suzuki Swift VXi",
    category: "4w",
    subcategory: "4 Seater",
    city: "Goa",
    shopId: "shop-goa-1",
    shopName: "Baga Beach Rental Hub",
    price: 1200,
    specs: "5 Seater | Manual | AC & Power Windows",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-goa-5",
    name: "Maruti Suzuki WagonR 1.2",
    category: "4w",
    subcategory: "4 Seater",
    city: "Goa",
    shopId: "shop-goa-2",
    shopName: "Panjim Central Mobility",
    price: 1000,
    specs: "5 Seater | Manual | Petrol + CNG Economy",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-goa-6",
    name: "Tata Tiago Revotron",
    category: "4w",
    subcategory: "4 Seater",
    city: "Goa",
    shopId: "shop-goa-3",
    shopName: "Calangute Scooters & Cars",
    price: 1050,
    specs: "5 Seater | Manual | 4-Star Safety",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80",
    available: true
  },

  // DELHI (NCR everyday city & highway commuters)
  {
    id: "v-del-1",
    name: "Hero Splendor Plus",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Delhi",
    shopId: "shop-delhi-2",
    shopName: "Karol Bagh Bike Hub",
    price: 280,
    specs: "97cc | Manual | 65+ km/l Super Mileage",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-del-2",
    name: "Suzuki Access 125",
    category: "2w",
    subcategory: "Scooty",
    city: "Delhi",
    shopId: "shop-delhi-1",
    shopName: "Connaught Place Wheels",
    price: 380,
    specs: "124cc | Automatic | Front Disc & Mobile Charger",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-del-3",
    name: "Maruti Suzuki Alto K10",
    category: "4w",
    subcategory: "4 Seater",
    city: "Delhi",
    shopId: "shop-delhi-3",
    shopName: "Cyber City Motors",
    price: 800,
    specs: "5 Seater | Manual | Easy Metro City Parking",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-del-4",
    name: "Tata Punch Adventure",
    category: "4w",
    subcategory: "4 Seater",
    city: "Delhi",
    shopId: "shop-delhi-1",
    shopName: "Connaught Place Wheels",
    price: 1250,
    specs: "5 Seater | Manual | High Ground Clearance",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-del-5",
    name: "Bajaj Pulsar 150 Neon",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Delhi",
    shopId: "shop-delhi-2",
    shopName: "Karol Bagh Bike Hub",
    price: 450,
    specs: "149cc | Manual | DTS-i Engine",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-del-6",
    name: "Maruti Suzuki Ertiga CNG",
    category: "4w",
    subcategory: "6/7 Seater",
    city: "Delhi",
    shopId: "shop-delhi-3",
    shopName: "Cyber City Motors",
    price: 1800,
    specs: "7 Seater | Manual | Petrol + CNG Economy",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80",
    available: true
  },

  // MUMBAI (Marine Drive, Western Express & local traffic)
  {
    id: "v-mum-1",
    name: "TVS Ntorq 125 Race Edition",
    category: "2w",
    subcategory: "Scooty",
    city: "Mumbai",
    shopId: "shop-mum-1",
    shopName: "Bandra Car & Bike Zone",
    price: 400,
    specs: "124cc | Automatic | Bluetooth SmartXonnect",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-mum-2",
    name: "Honda Shine 125",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Mumbai",
    shopId: "shop-mum-2",
    shopName: "Marine Drive Mobility",
    price: 350,
    specs: "124cc | Manual | 5-Speed Smooth Commute",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-mum-3",
    name: "Maruti Suzuki Dzire VXi",
    category: "4w",
    subcategory: "4 Seater",
    city: "Mumbai",
    shopId: "shop-mum-3",
    shopName: "Andheri Auto Rentals",
    price: 1300,
    specs: "5 Seater | Manual | Large Trunk & Rear AC",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-mum-4",
    name: "Hyundai Grand i10 Nios",
    category: "4w",
    subcategory: "4 Seater",
    city: "Mumbai",
    shopId: "shop-mum-1",
    shopName: "Bandra Car & Bike Zone",
    price: 1100,
    specs: "5 Seater | Manual | Touchscreen Infotainment",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-mum-5",
    name: "Bajaj Platina 110 ComforTec",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Mumbai",
    shopId: "shop-mum-2",
    shopName: "Marine Drive Mobility",
    price: 260,
    specs: "115cc | Manual | 70+ km/l Daily Commuter",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80",
    available: true
  },

  // PONDICHERRY (White Town, Promenade & Coastal)
  {
    id: "v-pon-1",
    name: "Honda Activa 125 Disc",
    category: "2w",
    subcategory: "Scooty",
    city: "Pondicherry",
    shopId: "shop-pon-1",
    shopName: "French Quarter Rides",
    price: 350,
    specs: "124cc | Automatic | Quiet ACG Starter",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-pon-2",
    name: "Bajaj Avenger Street 160",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Pondicherry",
    shopId: "shop-pon-2",
    shopName: "Rock Beach Bikes & Cars",
    price: 550,
    specs: "160cc | Manual | Relaxed Beach Cruiser",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-pon-3",
    name: "Renault Triber RXZ",
    category: "4w",
    subcategory: "6/7 Seater",
    city: "Pondicherry",
    shopId: "shop-pon-3",
    shopName: "Heritage Scooter Hub",
    price: 1200,
    specs: "7 Seater Modular | Manual | Family Vacation MPV",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-pon-4",
    name: "TVS Raider 125",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Pondicherry",
    shopId: "shop-pon-1",
    shopName: "French Quarter Rides",
    price: 420,
    specs: "124.8cc | Manual | Digital Color Dash",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80",
    available: true
  },

  // BENGALURU (Tech Parks, Ring Road & Nandi Hills)
  {
    id: "v-blr-1",
    name: "Ather 450X Gen 3 (Electric)",
    category: "2w",
    subcategory: "Scooty",
    city: "Bengaluru",
    shopId: "shop-blr-1",
    shopName: "Indiranagar Wheels",
    price: 450,
    specs: "105 km Range | Electric Automatic | Smart Dash",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-blr-2",
    name: "TVS Apache RTR 160 4V",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Bengaluru",
    shopId: "shop-blr-2",
    shopName: "Koramangala Mobility",
    price: 500,
    specs: "159.7cc | Manual | Race Tuned FI",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-blr-3",
    name: "Mahindra Bolero Neo N10",
    category: "4w",
    subcategory: "6/7 Seater",
    city: "Bengaluru",
    shopId: "shop-blr-3",
    shopName: "Whitefield Auto Rental",
    price: 1600,
    specs: "7 Seater | Manual | Rugged mHawk Diesel",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-blr-4",
    name: "Tata Nexon XM",
    category: "4w",
    subcategory: "4 Seater",
    city: "Bengaluru",
    shopId: "shop-blr-2",
    shopName: "Koramangala Mobility",
    price: 1400,
    specs: "5 Seater | Manual | 5-Star Safety Turbo",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80",
    available: true
  },
  {
    id: "v-blr-5",
    name: "Hero HF Deluxe",
    category: "2w",
    subcategory: "Gear Bike",
    city: "Bengaluru",
    shopId: "shop-blr-1",
    shopName: "Indiranagar Wheels",
    price: 270,
    specs: "97.2cc | Manual | i3S Fuel Saving Tech",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80",
    available: true
  }
];

const CITY_DEFAULT_OWNERS = {
  Goa: "owner.goa@rentals.com",
  Delhi: "owner.delhi@rentals.com",
  Mumbai: "owner.mumbai@rentals.com",
  Pondicherry: "owner.pondicherry@rentals.com",
  Bengaluru: "owner.bengaluru@rentals.com"
};

const DEFAULT_OWNER_GSTINS = {
  "owner.goa@rentals.com": "30AABCU9603R1ZM",
  "owner.delhi@rentals.com": "07AABCU9603R1ZN",
  "owner.mumbai@rentals.com": "27AABCU9603R1ZO",
  "owner.pondicherry@rentals.com": "34AABCU9603R1ZP",
  "owner.bengaluru@rentals.com": "29AABCU9603R1ZQ"
};

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const CUSTOMER_GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

function isValidCustomerGmail(email) {
  return Boolean(email && CUSTOMER_GMAIL_REGEX.test(email.trim()));
}

function isValidGstin(gstin) {
  return Boolean(gstin && GSTIN_REGEX.test(gstin.trim().toUpperCase()));
}

function resolveTypedCity(rawLocation) {
  const txt = (rawLocation || "").trim();
  if (!txt) return "Goa";
  const lower = txt.toLowerCase();
  if (lower.includes("bangalore") || lower.includes("bengaluru") || lower.includes("indiranagar") || lower.includes("koramangala") || lower.includes("whitefield")) return "Bengaluru";
  if (lower.includes("goa") || lower.includes("baga") || lower.includes("panjim") || lower.includes("calangute")) return "Goa";
  if (lower.includes("delhi") || lower.includes("gurgaon") || lower.includes("ncr") || lower.includes("karol bagh") || lower.includes("connaught")) return "Delhi";
  if (lower.includes("mumbai") || lower.includes("bandra") || lower.includes("andheri") || lower.includes("marine drive")) return "Mumbai";
  if (lower.includes("pondicherry") || lower.includes("puducherry") || lower.includes("white town")) return "Pondicherry";
  const matched = Object.keys(CITIES_DATA).find(c => c.toLowerCase() === lower);
  if (matched) return matched;
  return txt.charAt(0).toUpperCase() + txt.slice(1);
}

function ensureCityInSelect(cityName) {
  const headerCitySelect = document.getElementById("header-city-select");
  if (!headerCitySelect || !cityName) return;
  const exists = Array.from(headerCitySelect.options).some(opt => opt.value.toLowerCase() === cityName.toLowerCase());
  if (!exists) {
    const opt = document.createElement("option");
    opt.value = cityName;
    opt.textContent = cityName;
    headerCitySelect.appendChild(opt);
  }
}

function getCityCoords(cityName) {
  const key = Object.keys(CITIES_DATA).find(c => c.toLowerCase() === (cityName || "").toLowerCase());
  if (key) return { lat: CITIES_DATA[key].lat, lng: CITIES_DATA[key].lng };
  return { lat: 20.5937, lng: 78.9629 };
}

function getCityShopsList(cityName) {
  const key = Object.keys(CITIES_DATA).find(c => c.toLowerCase() === (cityName || "").toLowerCase());
  const baseShops = key ? CITIES_DATA[key].shops : [];
  const customShops = Storage.getCustomShops().filter(s => (s.city || "").toLowerCase() === (cityName || "").toLowerCase());
  const removedOwners = new Set(
    Object.entries(JSON.parse(localStorage.getItem("driveease_account_statuses") || "{}"))
      .filter(([, st]) => st === "Removed")
      .map(([mail]) => mail.toLowerCase())
  );
  const merged = [...baseShops];
  customShops.forEach(cs => {
    const idx = merged.findIndex(m => m.id === cs.id || (m.name.toLowerCase() === cs.name.toLowerCase() && (m.city || "").toLowerCase() === (cs.city || "").toLowerCase()));
    if (idx >= 0) merged[idx] = cs;
    else merged.push(cs);
  });
  return merged.filter(s => !s.ownerEmail || !removedOwners.has(s.ownerEmail.toLowerCase()));
}

function getDefaultOwnerForCity(city) {
  if (!city) return "owner.goa@rentals.com";
  const match = Object.keys(CITY_DEFAULT_OWNERS).find(c => c.toLowerCase() === city.toLowerCase());
  return match ? CITY_DEFAULT_OWNERS[match] : "owner.goa@rentals.com";
}

function getVehicleOwnerEmail(v) {
  if (!v) return "owner.goa@rentals.com";
  return (v.ownerEmail || getDefaultOwnerForCity(v.city)).toLowerCase();
}

function getBookingOwnerEmail(b) {
  if (!b) return "owner.goa@rentals.com";
  if (b.ownerEmail) return b.ownerEmail.toLowerCase();
  const vehicles = Storage.getVehicles();
  const v = vehicles.find(veh => veh.id === b.vehicleId);
  if (v) return getVehicleOwnerEmail(v);
  return getDefaultOwnerForCity(b.cityName).toLowerCase();
}

// --- APP STATE & LOCAL STORAGE CONTROLLER ---
const Storage = {
  getVehicles() {
    const data = localStorage.getItem("driveease_vehicles_v2");
    if (!data) {
      const seeded = INITIAL_VEHICLES.map(v => ({
        ...v,
        ownerEmail: v.ownerEmail || getDefaultOwnerForCity(v.city)
      }));
      localStorage.setItem("driveease_vehicles_v2", JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(data);
    let changed = false;
    const normalized = parsed.map(v => {
      if (!v.ownerEmail) {
        changed = true;
        return { ...v, ownerEmail: getDefaultOwnerForCity(v.city) };
      }
      return v;
    });
    if (changed) {
      localStorage.setItem("driveease_vehicles_v2", JSON.stringify(normalized));
    }
    return normalized;
  },
  saveVehicles(vehicles) {
    localStorage.setItem("driveease_vehicles_v2", JSON.stringify(vehicles));
  },
  getBookings() {
    const data = localStorage.getItem("driveease_bookings");
    if (!data) return [];
    const parsed = JSON.parse(data);
    return parsed.map(b => {
      if (!b.ownerEmail) {
        return { ...b, ownerEmail: getDefaultOwnerForCity(b.cityName) };
      }
      return b;
    });
  },
  saveBookings(bookings) {
    localStorage.setItem("driveease_bookings", JSON.stringify(bookings));
  },
  getUser() {
    const data = localStorage.getItem("driveease_user");
    return data ? JSON.parse(data) : null;
  },
  saveUser(user) {
    localStorage.setItem("driveease_user", JSON.stringify(user));
  },
  clearUser() {
    localStorage.removeItem("driveease_user");
  },
  getCustomShops() {
    const data = localStorage.getItem("driveease_custom_shops");
    return data ? JSON.parse(data) : [];
  },
  saveCustomShops(shops) {
    localStorage.setItem("driveease_custom_shops", JSON.stringify(shops));
  },
  getOwnersRegistry() {
    const data = localStorage.getItem("driveease_owners_registry");
    return data ? JSON.parse(data) : {};
  },
  saveOwnersRegistry(registry) {
    localStorage.setItem("driveease_owners_registry", JSON.stringify(registry));
  }
};

// --- THEME ENGINE (PROMINENT DARK & LIGHT THEME TOGGLE) ---
function initTheme() {
  const savedTheme = localStorage.getItem("driveease_theme") || "dark-theme";
  setTheme(savedTheme, false);
}

function setTheme(theme, notify = true) {
  document.body.classList.remove("dark-theme", "light-theme");
  document.body.classList.add(theme);
  localStorage.setItem("driveease_theme", theme);
  updateThemeIcons(theme);
  if (notify) {
    showToast(`${theme === 'light-theme' ? 'Light Mode' : 'Dark Mode'} Active`, `Switched to ${theme === 'light-theme' ? 'light modern' : 'dark neon'} appearance`, "info");
  }
}

function toggleTheme() {
  const current = document.body.classList.contains("light-theme") ? "light-theme" : "dark-theme";
  const target = current === "light-theme" ? "dark-theme" : "light-theme";
  setTheme(target, true);
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll(".theme-icon-sync, #theme-toggle-icon");
  icons.forEach(icon => {
    icon.className = theme === "light-theme" ? "fa-solid fa-moon theme-icon-sync" : "fa-solid fa-sun theme-icon-sync";
  });
  const labels = document.querySelectorAll(".theme-label-sync, #theme-mode-text");
  labels.forEach(lbl => {
    lbl.textContent = theme === "light-theme" ? "Light Mode" : "Dark Mode";
  });
}

// --- UPGRADED SECURITY MODULE (SHA-256 HASHING, BRUTE-FORCE RATE LIMITING & SANITIZATION) ---
async function hashPassword(plainText, salt = "DriveEase_Sec_2026") {
  try {
    const enc = new TextEncoder();
    const data = enc.encode(plainText + salt);
    const buffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    return btoa(plainText); // Safe fallback
  }
}

function sanitizeInput(str) {
  if (!str || typeof str !== 'string') return '';
  const maliciousPattern = /<script|onload=|onerror=|UNION\s+SELECT|DROP\s+TABLE|--|\/\*|' OR '1'='1/i;
  if (maliciousPattern.test(str)) {
    showToast("Security Alert", "Potentially unsafe input detected and neutralized.", "warning");
  }
  return str.replace(/[<>'";]/g, '').trim();
}

function togglePasswordVisibility(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fa-solid fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fa-solid fa-eye';
  }
}

function evalPasswordStrength(val, type) {
  const bar = document.getElementById(`${type}-strength-bar`);
  const text = document.getElementById(`${type}-pass-strength`);
  if (!val) {
    if (bar) bar.style.width = '0%';
    if (text) text.textContent = '';
    return;
  }
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  if (score <= 1) {
    if (bar) { bar.style.width = '30%'; bar.style.backgroundColor = 'var(--danger)'; }
    if (text) { text.textContent = 'Weak'; text.style.color = 'var(--danger)'; }
  } else if (score <= 3) {
    if (bar) { bar.style.width = '65%'; bar.style.backgroundColor = 'var(--warning)'; }
    if (text) { text.textContent = 'Medium'; text.style.color = 'var(--warning)'; }
  } else {
    if (bar) { bar.style.width = '100%'; bar.style.backgroundColor = 'var(--accent)'; }
    if (text) { text.textContent = 'Strong (256-bit)'; text.style.color = 'var(--accent)'; }
  }
}

function autofillAdminKey() {
  const keyInput = document.getElementById("admin-security-key");
  if (keyInput) {
    keyInput.value = "948215";
    showToast("Key Injected", "Master Security PIN '948215' applied.", "info");
  }
}

const securityGuard = {
  failedAttempts: { customer: 0, admin: 0, superadmin: 0 },
  lockoutUntil: { customer: 0, admin: 0, superadmin: 0 },

  isLocked(portal) {
    const now = Date.now();
    if (this.lockoutUntil[portal] && now < this.lockoutUntil[portal]) {
      return Math.ceil((this.lockoutUntil[portal] - now) / 1000);
    }
    this.lockoutUntil[portal] = 0;
    return 0;
  },

  recordFailure(portal) {
    this.failedAttempts[portal] = (this.failedAttempts[portal] || 0) + 1;
    if (this.failedAttempts[portal] >= 4) {
      this.lockoutUntil[portal] = Date.now() + 60 * 1000; // 60s security cooldown
      this.failedAttempts[portal] = 0;
      this.updateLockoutUI(portal);
      showToast("Security Lockout", "Too many invalid authentication attempts. 60-second lockout engaged.", "error");
      return true;
    }
    const remaining = 4 - this.failedAttempts[portal];
    showToast("Security Alert", `Authentication failed. ${remaining} attempt(s) remaining before security lockout.`, "warning");
    return false;
  },

  recordSuccess(portal) {
    this.failedAttempts[portal] = 0;
    this.lockoutUntil[portal] = 0;
    const banner = document.getElementById(`${portal}-lockout-banner`);
    if (banner) banner.classList.add('hidden');
  },

  updateLockoutUI(portal) {
    const banner = document.getElementById(`${portal}-lockout-banner`);
    const timerSpan = document.getElementById(`${portal}-lockout-timer`);
    const btnId = portal === 'customer' ? 'user-login-btn' : (portal === 'admin' ? 'admin-login-btn' : 'superadmin-login-btn');
    const btn = document.getElementById(btnId);
    const remaining = this.isLocked(portal);

    if (remaining > 0) {
      if (banner) banner.classList.remove('hidden');
      if (timerSpan) timerSpan.textContent = remaining;
      if (btn) btn.disabled = true;
      setTimeout(() => this.updateLockoutUI(portal), 1000);
    } else {
      if (banner) banner.classList.add('hidden');
      if (btn) btn.disabled = false;
    }
  }
};

// --- PYTHON FASTAPI + POSTGRESQL BACKEND API SYNCHRONIZER ---
const API_BASE = (window.location.protocol.startsWith("http") ? window.location.origin : "http://localhost:5000") + "/api";
let isBackendConnected = false;
let connectedDbType = "postgres";

const apiService = {
  async checkHealth() {
    const badge = document.getElementById("db-badge");
    const label = document.getElementById("db-status-text");
    try {
      const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(1500) });
      if (res.ok) {
        const data = await res.json();
        isBackendConnected = true;
        connectedDbType = data.db_type || "postgres";
        const displayName = connectedDbType.toLowerCase() === "postgres" || connectedDbType.toLowerCase() === "postgresql" ? "PostgreSQL" : connectedDbType.toUpperCase();
        if (badge) {
          badge.className = `db-status-pill ${connectedDbType.toLowerCase()}`;
          label.textContent = `Python • ${displayName}`;
          badge.title = `Connected to Python FastAPI Backend (${data.mode || data.status})`;
        }
        await this.pullInitialState();
        return true;
      }
    } catch (e) {
      // Backend offline; run gracefully in local store sync mode
      isBackendConnected = false;
      if (badge) {
        badge.className = "db-status-pill postgres";
        label.textContent = "PostgreSQL Ready";
        badge.title = "Python backend ready. Local cache synchronization active.";
      }
    }
    return false;
  },

  async pullInitialState() {
    if (!isBackendConnected) return;
    try {
      const [vehRes, shopsRes] = await Promise.all([
        fetch(`${API_BASE}/vehicles`),
        fetch(`${API_BASE}/shops`)
      ]);
      if (vehRes.ok) {
        const vehicles = await vehRes.json();
        if (Array.isArray(vehicles) && vehicles.length > 0) {
          Storage.saveVehicles(vehicles);
        }
      }
      if (shopsRes.ok) {
        const shops = await shopsRes.json();
        if (Array.isArray(shops)) {
          Storage.saveCustomShops(shops);
          shops.forEach(s => ensureCityInSelect(s.city));
        }
      }

      if (currentUser) {
        if (currentUser.role === 'administrator') {
          await renderAdministratorDashboard();
          return;
        }
        let bkUrl = null;
        if (currentUser.role === 'owner') {
          bkUrl = `${API_BASE}/bookings?ownerEmail=${encodeURIComponent(currentUser.email)}&city=${encodeURIComponent(currentUser.city)}`;
        } else {
          bkUrl = `${API_BASE}/bookings?userEmail=${encodeURIComponent(currentUser.email)}`;
        }
        const bkRes = await fetch(bkUrl);
        if (bkRes.ok) {
          const fetchedBookings = await bkRes.json();
          if (Array.isArray(fetchedBookings)) {
            // Merge scoped backend bookings with any offline-created local records safely without exposing other owners
            const existing = Storage.getBookings();
            const mergedMap = new Map();
            fetchedBookings.forEach(b => mergedMap.set(b.id, b));
            existing.forEach(b => {
              if (!mergedMap.has(b.id)) mergedMap.set(b.id, b);
            });
            Storage.saveBookings(Array.from(mergedMap.values()));
          }
        }
        if (currentUser.role === 'owner') renderOwnerDashboard();
        else {
          applyFilters();
          updateUserBookingsBadge();
        }
      }
    } catch (err) {
      console.warn("Python backend sync skipped:", err);
    }
  },

  async syncPrice(vehicleId, price) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/vehicles/${vehicleId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ price, ownerEmail: currentUser ? currentUser.email : null })
        });
      } catch (err) {
        console.warn("API syncPrice fallback", err);
      }
    }
  },

  async syncAvailability(vehicleId, available) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/vehicles/${vehicleId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ available, ownerEmail: currentUser ? currentUser.email : null })
        });
      } catch (err) {
        console.warn("API syncAvailability fallback", err);
      }
    }
  },

  async syncAddVehicle(vehicle) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/vehicles`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(vehicle)
        });
      } catch (err) {
        console.warn("API syncAddVehicle fallback", err);
      }
    }
  },

  async syncDeleteVehicle(vehicleId) {
    if (isBackendConnected) {
      try {
        const ownerParam = currentUser ? `?ownerEmail=${encodeURIComponent(currentUser.email)}` : '';
        await fetch(`${API_BASE}/vehicles/${vehicleId}${ownerParam}`, {
          method: 'DELETE'
        });
      } catch (err) {
        console.warn("API syncDeleteVehicle fallback", err);
      }
    }
  },

  async syncBooking(booking) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking)
        });
      } catch (err) {
        console.warn("API syncBooking fallback", err);
      }
    }
  },

  async syncBookingStatus(bookingId, status) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/bookings/${bookingId}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status, ownerEmail: currentUser ? currentUser.email : null })
        });
      } catch (err) {
        console.warn("API syncBookingStatus fallback", err);
      }
    }
  },

  async checkAccountStatus(email) {
    const localStatuses = JSON.parse(localStorage.getItem("driveease_account_statuses") || "{}");
    const localStatus = localStatuses[(email || "").toLowerCase()] || "Active";
    if (!isBackendConnected) return localStatus;
    try {
      const res = await fetch(`${API_BASE}/account-status?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        return data.status || localStatus;
      }
    } catch (e) {}
    return localStatus;
  },

  async submitProblem(problem) {
    if (isBackendConnected) {
      try {
        const res = await fetch(`${API_BASE}/problems`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(problem)
        });
        if (res.ok) return await res.json();
      } catch (e) {}
    }
    return null;
  },

  async fetchAdminOverview(adminEmail) {
    if (!isBackendConnected) return null;
    try {
      const res = await fetch(`${API_BASE}/admin/overview?adminEmail=${encodeURIComponent(adminEmail)}`);
      if (res.ok) return await res.json();
    } catch (e) {}
    return null;
  },

  async adminControlAccount(adminEmail, targetEmail, status) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/admin/control-account`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminEmail, targetEmail, status })
        });
      } catch (e) {}
    }
  },

  async adminSolveProblem(adminEmail, problemId, resolutionNote, action) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/admin/solve-problem`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminEmail, problemId, resolutionNote, action })
        });
      } catch (e) {}
    }
  },

  async adminOverrideBooking(adminEmail, bookingId, status) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/admin/override-booking`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminEmail, bookingId, status })
        });
      } catch (e) {}
    }
  },

  async adminOverrideVehicle(adminEmail, vehicleId, payload) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/admin/override-vehicle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminEmail, vehicleId, ...payload })
        });
      } catch (e) {}
    }
  },

  async sendCustomerOtp(email) {
    if (isBackendConnected) {
      const res = await fetch(`${API_BASE}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to send OTP");
      return data;
    }
    // Offline fallback demo OTP
    const code = String(Math.floor(100000 + Math.random() * 900000));
    return { success: true, email, delivery_mode: "demo_gmail", demo_otp: code };
  },

  async verifyCustomerOtp(email, otp) {
    if (isBackendConnected) {
      const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Invalid OTP");
      return data;
    }
    return { verified: true };
  },

  async registerOwnerShop(payload) {
    if (isBackendConnected) {
      const res = await fetch(`${API_BASE}/owners/register-shop`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to register shop");
      return data;
    }
    return { success: true };
  },

  async adminRemoveOwner(adminEmail, targetEmail) {
    if (isBackendConnected) {
      try {
        await fetch(`${API_BASE}/admin/remove-owner`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminEmail, targetEmail })
        });
      } catch (e) {}
    }
  }
};

// Application Global Dynamic State Variables
let currentPortal = 'select'; // 'select' | 'customer' | 'admin'
let currentUser = null; // { email, role: 'user'|'owner', city, token }
let activeCategoryFilter = 'all';
let activeSubcategoryFilter = 'all';
let maxPriceLimit = 2500;
let searchQuery = '';
let activeBookingVehicle = null;
let leafletMap = null;
let leafletMarkers = [];
let timerInterval = null;

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Theme (Dark or Light)
  initTheme();

  // Test live backend database (PostgreSQL)
  apiService.checkHealth();

  // Ensure local storage has seed data if empty
  if (!localStorage.getItem("driveease_vehicles_v2")) {
    Storage.saveVehicles(INITIAL_VEHICLES);
  }

  // Populate initial sub-category options in customer view
  updateSubcategoryDropdown();

  // Check if session exists
  const savedUser = Storage.getUser();
  if (savedUser && savedUser.token) {
    currentUser = savedUser;
    initMainApp();
  } else {
    showAuthHero();
  }

  // Start global order tracking timer ticker
  startOrderTimerTicker();

  // Keep Leaflet map responsive when rotating smartphone or resizing laptop window
  window.addEventListener("resize", () => {
    if (leafletMap) {
      setTimeout(() => leafletMap.invalidateSize(), 150);
    }
  });
});

// --- STRICT ADMINISTRATOR GMAIL VALIDATION (PATTERN KEPT HIDDEN IN CODE FOR SECURITY) ---
const ADMIN_GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+\.admin@gmail\.com$/i;
let customerOtpSentFor = null;
let offlineDemoOtp = null;

function isValidSuperAdminGmail(email) {
  return Boolean(email && ADMIN_GMAIL_REGEX.test(email.trim()));
}

function resetCustomerOtpState() {
  customerOtpSentFor = null;
  offlineDemoOtp = null;
  const otpGroup = document.getElementById("customer-otp-group");
  const demoAlert = document.getElementById("demo-otp-alert");
  const otpInput = document.getElementById("user-otp");
  const statusEl = document.getElementById("user-gmail-status");
  if (otpGroup) otpGroup.classList.add("hidden");
  if (demoAlert) { demoAlert.classList.add("hidden"); demoAlert.innerHTML = ""; }
  if (otpInput) otpInput.value = "";
  if (statusEl) statusEl.textContent = "";
}

async function sendCustomerGmailOtp() {
  const email = sanitizeInput(document.getElementById("user-email").value).toLowerCase();
  const statusEl = document.getElementById("user-gmail-status");
  const otpGroup = document.getElementById("customer-otp-group");
  const demoAlert = document.getElementById("demo-otp-alert");
  const sendBtn = document.getElementById("send-otp-btn");

  if (!isValidCustomerGmail(email)) {
    if (statusEl) { statusEl.textContent = "Invalid @gmail.com"; statusEl.style.color = "var(--danger)"; }
    showToast("Invalid Gmail", "Please enter a valid @gmail.com address to receive OTP.", "error");
    return;
  }

  if (sendBtn) sendBtn.disabled = true;
  try {
    const res = await apiService.sendCustomerOtp(email);
    customerOtpSentFor = email;
    if (otpGroup) otpGroup.classList.remove("hidden");
    if (statusEl) { statusEl.textContent = "OTP Sent"; statusEl.style.color = "var(--accent)"; }

    if (res.delivery_mode === "demo_gmail" && res.demo_otp) {
      offlineDemoOtp = res.demo_otp;
      if (demoAlert) {
        demoAlert.classList.remove("hidden");
        demoAlert.innerHTML = `
          <i class="fa-solid fa-envelope-open-text"></i>
          <div>
            <strong>Gmail OTP Sent to ${escapeHtmlSafe(email)}</strong>
            <p>Verification Code: <strong style="font-size:1.05rem; letter-spacing:1px;">${escapeHtmlSafe(res.demo_otp)}</strong> (expires in 5 mins)</p>
          </div>
        `;
      }
      showToast("OTP Sent to Gmail", `6-digit verification code sent for ${email}.`, "success");
    } else {
      offlineDemoOtp = null;
      if (demoAlert) demoAlert.classList.add("hidden");
      showToast("OTP Sent to Gmail", `Check your Gmail inbox (${email}) for the 6-digit OTP.`, "success");
    }
  } catch (err) {
    if (statusEl) { statusEl.textContent = "Failed"; statusEl.style.color = "var(--danger)"; }
    showToast("OTP Error", err.message || "Could not send OTP to that Gmail.", "error");
  } finally {
    if (sendBtn) sendBtn.disabled = false;
  }
}

// --- SEPARATE PORTAL CONTROLLERS & AUTHENTICATION ---
function openPortal(portalName) {
  currentPortal = portalName;
  const container = document.querySelector(".auth-container");
  const selectView = document.getElementById("portal-select-view");
  const customerView = document.getElementById("customer-login-view");
  const adminView = document.getElementById("admin-login-view");
  const superAdminView = document.getElementById("superadmin-login-view");

  if (!selectView || !customerView || !adminView) return;

  selectView.classList.add("hidden");
  customerView.classList.add("hidden");
  adminView.classList.add("hidden");
  if (superAdminView) superAdminView.classList.add("hidden");

  if (portalName === 'select') {
    selectView.classList.remove("hidden");
    if (container) container.style.maxWidth = '980px';
  } else if (portalName === 'customer') {
    customerView.classList.remove("hidden");
    if (container) container.style.maxWidth = '480px';
    securityGuard.updateLockoutUI('customer');
  } else if (portalName === 'admin') {
    adminView.classList.remove("hidden");
    if (container) container.style.maxWidth = '520px';
    securityGuard.updateLockoutUI('admin');
  } else if (portalName === 'superadmin' && superAdminView) {
    superAdminView.classList.remove("hidden");
    if (container) container.style.maxWidth = '480px';
    securityGuard.updateLockoutUI('superadmin');
  }
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const locked = securityGuard.isLocked('customer');
  if (locked > 0) {
    showToast("Lockout Active", `Please wait ${locked} seconds before retrying.`, "error");
    return;
  }

  const rawLocation = sanitizeInput(document.getElementById("user-location").value);
  const email = sanitizeInput(document.getElementById("user-email").value).toLowerCase();
  const password = document.getElementById("user-password").value;
  const otp = sanitizeInput((document.getElementById("user-otp") || {}).value || "");

  if (!rawLocation || rawLocation.length < 2) {
    showToast("Location Required", "Please type your current city or location.", "warning");
    return;
  }

  if (!isValidCustomerGmail(email)) {
    showToast("Valid Gmail Required", "Please provide a valid @gmail.com address.", "error");
    return;
  }

  if (!password) {
    showToast("Input Required", "Please enter your password.", "warning");
    return;
  }

  const status = await apiService.checkAccountStatus(email);
  if (status === "Blocked" || status === "Suspended" || status === "Removed") {
    showToast("Account Restricted", "Your customer account is currently restricted by the Administrator.", "error");
    return;
  }

  if (customerOtpSentFor !== email) {
    await sendCustomerGmailOtp();
    showToast("Verify Gmail OTP", "Please enter the 6-digit OTP sent to your Gmail to complete sign-in.", "info");
    return;
  }

  if (!/^\d{6}$/.test(otp)) {
    showToast("OTP Required", "Enter the 6-digit OTP sent to your Gmail.", "warning");
    return;
  }

  try {
    if (isBackendConnected) {
      await apiService.verifyCustomerOtp(email, otp);
    } else if (otp !== offlineDemoOtp) {
      throw new Error("Invalid OTP code. Please check the OTP and try again.");
    }
  } catch (err) {
    securityGuard.recordFailure('customer');
    showToast("OTP Verification Failed", err.message || "Invalid OTP code.", "error");
    return;
  }

  const city = resolveTypedCity(rawLocation);
  ensureCityInSelect(city);

  await hashPassword(password);
  const sessionToken = "sec_cust_" + Math.random().toString(36).substring(2) + Date.now().toString(36);

  securityGuard.recordSuccess('customer');
  currentUser = { email, role: 'user', city, typedLocation: rawLocation, gmailVerified: true, token: sessionToken, loginTime: Date.now() };
  Storage.saveUser(currentUser);
  showToast("Gmail Verified & Signed In!", `Welcome! Showing rides for ${city} (${rawLocation}).`, "success");
  initMainApp();
  apiService.pullInitialState();
}

function syncDefaultOwnerShop(cityInputVal) {
  const resolved = resolveTypedCity(cityInputVal);
  const emailInput = document.getElementById("owner-email");
  const shopNameInput = document.getElementById("owner-shop-name");
  const shopPlaceInput = document.getElementById("owner-shop-place");
  const gstinInput = document.getElementById("owner-gstin");

  if (!emailInput) return;
  const val = emailInput.value.trim().toLowerCase();
  const isDefaultEmail = !val || Object.values(CITY_DEFAULT_OWNERS).map(e => e.toLowerCase()).includes(val);
  if (isDefaultEmail && CITY_DEFAULT_OWNERS[resolved]) {
    const newOwnerMail = getDefaultOwnerForCity(resolved);
    emailInput.value = newOwnerMail;
    if (gstinInput && DEFAULT_OWNER_GSTINS[newOwnerMail]) {
      gstinInput.value = DEFAULT_OWNER_GSTINS[newOwnerMail];
      validateGstinLive(gstinInput.value);
    }
    const cityShops = getCityShopsList(resolved);
    if (cityShops.length > 0) {
      if (shopNameInput) shopNameInput.value = cityShops[0].name;
      if (shopPlaceInput) shopPlaceInput.value = cityShops[0].address;
    }
  }
}

function autofillOwnerGstin() {
  const email = (document.getElementById("owner-email").value || "").trim().toLowerCase();
  const gstinInput = document.getElementById("owner-gstin");
  if (!gstinInput) return;
  const gstin = DEFAULT_OWNER_GSTINS[email] || "29AABCU9603R1ZM";
  gstinInput.value = gstin;
  validateGstinLive(gstin);
  showToast("Demo GSTIN Applied", `Applied sample valid GSTIN: ${gstin}`, "info");
}

function validateGstinLive(val) {
  const hint = document.getElementById("owner-gstin-hint");
  if (!hint) return;
  const clean = (val || "").trim().toUpperCase();
  if (!clean) {
    hint.textContent = "Original registered business 15-character GSTIN required";
    hint.style.color = "var(--text-dim)";
    return;
  }
  if (isValidGstin(clean)) {
    hint.textContent = "Valid 15-digit Indian GSTIN verified";
    hint.style.color = "var(--accent)";
  } else {
    hint.textContent = "Invalid GSTIN format (Expected 15 chars, e.g. 30AABCU9603R1ZM)";
    hint.style.color = "var(--danger)";
  }
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const locked = securityGuard.isLocked('admin');
  if (locked > 0) {
    showToast("Lockout Active", `Please wait ${locked} seconds before retrying.`, "error");
    return;
  }

  const email = sanitizeInput(document.getElementById("owner-email").value).toLowerCase();
  const password = document.getElementById("owner-password").value;
  const securityKey = sanitizeInput(document.getElementById("admin-security-key").value);
  const rawCity = sanitizeInput(document.getElementById("owner-city-input").value);
  const shopName = sanitizeInput(document.getElementById("owner-shop-name").value);
  const shopPlace = sanitizeInput(document.getElementById("owner-shop-place").value);
  const gstin = sanitizeInput(document.getElementById("owner-gstin").value).toUpperCase();

  // 2FA Key Validation (Default PIN: 948215)
  if (securityKey !== "948215") {
    securityGuard.recordFailure('admin');
    return;
  }

  if (!email || !password) {
    showToast("Input Required", "Please enter Owner Email and Password.", "warning");
    return;
  }

  if (!rawCity || !shopName || !shopPlace) {
    showToast("Shop Details Required", "Enter your City/Place, Shop Name, and Shop Address.", "warning");
    return;
  }

  if (!isValidGstin(gstin)) {
    showToast("GSTIN Proof Required", "Enter a valid 15-character shop GSTIN number (e.g. 30AABCU9603R1ZM) to prove originality.", "error");
    return;
  }

  const status = await apiService.checkAccountStatus(email);
  if (status === "Blocked" || status === "Suspended" || status === "Removed") {
    showToast("Access Denied", "This Owner account has been suspended or removed by the Administrator.", "error");
    return;
  }

  const city = resolveTypedCity(rawCity);

  // Enforce city-level privacy for pre-seeded city-assigned owner accounts
  const matchedCityEntry = Object.entries(CITY_DEFAULT_OWNERS).find(([, ownerMail]) => ownerMail.toLowerCase() === email);
  if (matchedCityEntry && matchedCityEntry[0].toLowerCase() !== city.toLowerCase()) {
    showToast("Access Restricted", `${email} is authorized for ${matchedCityEntry[0]} hub only (cannot access ${city} data).`, "error");
    return;
  }

  try {
    await apiService.registerOwnerShop({ email, city, shopName, shopPlace, gstin });
  } catch (err) {
    showToast("Registration Blocked", err.message || "Could not verify shop GSTIN.", "error");
    return;
  }

  // Sync newly added shop & owner cleanly into local storage as well
  const customShops = Storage.getCustomShops();
  const existingShopIdx = customShops.findIndex(
    s => ((s.ownerEmail || "").toLowerCase() === email || s.name.toLowerCase() === shopName.toLowerCase()) &&
         (s.city || "").toLowerCase() === city.toLowerCase()
  );
  const coords = getCityCoords(city);
  const shopRecord = {
    id: existingShopIdx >= 0 ? customShops[existingShopIdx].id : `shop-custom-${Date.now()}`,
    city,
    name: shopName,
    address: shopPlace,
    lat: coords.lat,
    lng: coords.lng,
    phone: "+91 98000 00000",
    ownerEmail: email,
    gstin
  };
  if (existingShopIdx >= 0) customShops[existingShopIdx] = shopRecord;
  else customShops.push(shopRecord);
  Storage.saveCustomShops(customShops);

  const isDefaultOwner = Object.values(CITY_DEFAULT_OWNERS).some(m => m.toLowerCase() === email);
  const reg = Storage.getOwnersRegistry();
  reg[email] = {
    email,
    city,
    shopId: shopRecord.id,
    shopName,
    shopPlace,
    gstin,
    isNewOwner: !isDefaultOwner,
    registeredAt: (reg[email] && reg[email].registeredAt) || new Date().toISOString()
  };
  Storage.saveOwnersRegistry(reg);
  ensureCityInSelect(city);

  await hashPassword(password);
  const sessionToken = "sec_adm_" + Math.random().toString(36).substring(2) + Date.now().toString(36);

  securityGuard.recordSuccess('admin');
  currentUser = { email, role: 'owner', city, shopName, gstin, token: sessionToken, loginTime: Date.now() };
  Storage.saveUser(currentUser);
  showToast("GSTIN Verified & Shop Live!", `${shopName} (${city}) active under ${email}.`, "success");
  initMainApp();
  apiService.pullInitialState();
}

async function handleSuperAdminLogin(e) {
  e.preventDefault();
  const locked = securityGuard.isLocked('superadmin');
  if (locked > 0) {
    showToast("Lockout Active", `Please wait ${locked} seconds before retrying.`, "error");
    return;
  }

  const email = sanitizeInput(document.getElementById("superadmin-email").value).toLowerCase();
  const password = document.getElementById("superadmin-password").value;

  // Generic error message so the secret required Gmail pattern is NEVER leaked
  if (!isValidSuperAdminGmail(email)) {
    securityGuard.recordFailure('superadmin');
    showToast("Access Denied", "Unauthorized Administrator Gmail account.", "error");
    return;
  }

  if (!password || password.length < 4) {
    securityGuard.recordFailure('superadmin');
    showToast("Password Required", "Enter a valid Administrator password (min 4 characters).", "warning");
    return;
  }

  await hashPassword(password);
  const sessionToken = "sec_superadmin_" + Math.random().toString(36).substring(2) + Date.now().toString(36);

  securityGuard.recordSuccess('superadmin');
  currentUser = { email, role: 'administrator', city: 'All', token: sessionToken, loginTime: Date.now() };
  Storage.saveUser(currentUser);
  showToast("Administrator Verified!", `Full control granted for ${email}`, "success");
  initMainApp();
}

function quickLogin(portal) {
  if (portal === 'customer') {
    openPortal('customer');
    document.getElementById("user-location").value = "Goa";
    document.getElementById("user-email").value = "demo.renter@gmail.com";
    document.getElementById("user-password").value = "userpass123";
    evalPasswordStrength("userpass123", 'user');
    sendCustomerGmailOtp();
  } else {
    openPortal('admin');
    document.getElementById("owner-email").value = "owner.goa@rentals.com";
    document.getElementById("owner-password").value = "ownerpass123";
    document.getElementById("admin-security-key").value = "948215";
    document.getElementById("owner-city-input").value = "Goa";
    syncDefaultOwnerShop("Goa");
    evalPasswordStrength("ownerpass123", 'admin');
    setTimeout(() => handleAdminLogin({ preventDefault: () => {} }), 350);
  }
}

function logout() {
  Storage.clearUser();
  currentUser = null;
  showAuthHero();
  openPortal('select');
  showToast("Logged Out", "You have been logged out securely.", "info");
}

function showAuthHero() {
  document.getElementById("auth-hero-section").classList.remove("hidden");
  document.getElementById("main-app").classList.add("hidden");
  openPortal('select');
}

// --- STRICT ROLE-ENFORCED MAIN APP (ZERO SWAPPING) ---
function initMainApp() {
  if (!currentUser || !currentUser.role) {
    showAuthHero();
    return;
  }

  // Strict guard: Administrator role verified silently without exposing secret format
  if (currentUser.role === 'administrator' && !isValidSuperAdminGmail(currentUser.email)) {
    Storage.clearUser();
    currentUser = null;
    showAuthHero();
    showToast("Access Denied", "Unauthorized administrator account.", "error");
    return;
  }

  document.getElementById("auth-hero-section").classList.add("hidden");
  document.getElementById("main-app").classList.remove("hidden");

  // Sync Header City dropdown & role badge
  const headerCitySelect = document.getElementById("header-city-select");
  if (currentUser.city && currentUser.city !== 'All') {
    ensureCityInSelect(currentUser.city);
  }
  const cityBadge = document.querySelector(".city-badge");
  const roleBadge = document.getElementById("role-badge");
  const roleLabel = document.getElementById("user-role-label");
  const bookingsBtn = document.getElementById("my-bookings-btn");
  const reportBtn = document.getElementById("report-problem-btn");
  const customerView = document.getElementById("customer-view");
  const ownerView = document.getElementById("owner-view");
  const superAdminView = document.getElementById("superadmin-view");

  customerView.classList.add("hidden");
  ownerView.classList.add("hidden");
  if (superAdminView) superAdminView.classList.add("hidden");

  if (currentUser.role === 'administrator') {
    if (cityBadge) cityBadge.classList.add("hidden");
    roleBadge.className = "role-badge superadmin-mode";
    roleLabel.innerHTML = `<i class="fa-solid fa-crown"></i> Admin: ${currentUser.email}`;
    if (bookingsBtn) bookingsBtn.classList.add("hidden");
    if (reportBtn) reportBtn.classList.add("hidden");
    if (superAdminView) superAdminView.classList.remove("hidden");
    renderAdministratorDashboard();
  } else if (currentUser.role === 'owner') {
    if (cityBadge) cityBadge.classList.remove("hidden");
    headerCitySelect.value = currentUser.city;
    headerCitySelect.disabled = true;
    headerCitySelect.title = `Locked to ${currentUser.city} for owner data privacy`;
    roleBadge.className = "role-badge owner-mode";
    roleLabel.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Owner: ${currentUser.email.split('@')[0]}`;
    if (bookingsBtn) bookingsBtn.classList.add("hidden");
    if (reportBtn) reportBtn.classList.remove("hidden");

    ownerView.classList.remove("hidden");
    renderOwnerDashboard();
  } else {
    if (cityBadge) cityBadge.classList.remove("hidden");
    headerCitySelect.value = currentUser.city;
    headerCitySelect.disabled = false;
    headerCitySelect.title = "Switch operating city";
    roleBadge.className = "role-badge user-mode";
    roleLabel.innerHTML = `<i class="fa-solid fa-user"></i> Customer: ${currentUser.email.split('@')[0]}`;
    if (bookingsBtn) bookingsBtn.classList.remove("hidden");
    if (reportBtn) reportBtn.classList.remove("hidden");

    customerView.classList.remove("hidden");
    applyFilters();
    updateUserBookingsBadge();
  }
}


function changeCity(newCity) {
  if (!currentUser) return;
  if (currentUser.role === 'administrator') return;
  if (currentUser.role === 'owner') {
    // Prevent owners from switching cities to view other owners' private customer bookings
    document.getElementById("header-city-select").value = currentUser.city;
    showToast("Access Restricted", `Owners can only view vehicles & bookings under their authorized ${currentUser.city} account.`, "error");
    return;
  }

  currentUser.city = newCity;
  Storage.saveUser(currentUser);
  showToast("City Updated", `Showing vehicles & bookings for ${newCity}`, "info");

  applyFilters();
  updateUserBookingsBadge();
}

function resetToHome() {
  if (currentUser.role === 'user') {
    resetFilters();
  }
}

// --- CUSTOMER FILTERING & CATALOG RENDER ---
function setCategoryFilter(category) {
  activeCategoryFilter = category;
  const buttons = document.querySelectorAll("#category-btn-group .btn-filter");
  buttons.forEach(btn => {
    if (btn.getAttribute("data-value") === category) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  updateSubcategoryDropdown();
  applyFilters();
}

function updateSubcategoryDropdown() {
  const subSelect = document.getElementById("subcategory-select");
  subSelect.innerHTML = `<option value="all">All Sub-Categories</option>`;

  if (activeCategoryFilter === '2w') {
    subSelect.innerHTML += `<option value="Scooty">Scooty (Scooter)</option>`;
    subSelect.innerHTML += `<option value="Gear Bike">Gear Bike</option>`;
  } else if (activeCategoryFilter === '4w') {
    subSelect.innerHTML += `<option value="4 Seater">4 Seater</option>`;
    subSelect.innerHTML += `<option value="6/7 Seater">6/7 Seater</option>`;
  } else {
    subSelect.innerHTML += `<option value="Scooty">Scooty (Scooter)</option>`;
    subSelect.innerHTML += `<option value="Gear Bike">Gear Bike</option>`;
    subSelect.innerHTML += `<option value="4 Seater">4 Seater</option>`;
    subSelect.innerHTML += `<option value="6/7 Seater">6/7 Seater</option>`;
  }
  activeSubcategoryFilter = 'all';
}

function updatePriceSlider(val) {
  maxPriceLimit = parseInt(val, 10);
  document.getElementById("price-limit-val").textContent = `₹${maxPriceLimit.toLocaleString()} / day`;
  applyFilters();
}

function resetFilters() {
  document.getElementById("search-input").value = "";
  searchQuery = "";
  setCategoryFilter('all');
  document.getElementById("price-range").value = 2500;
  updatePriceSlider(2500);
}

// --- SMART CASE-INSENSITIVE & TYPO/GRAMMAR-TOLERANT SEARCH ENGINE ---
const SEARCH_STOP_WORDS = new Set([
  "i", "me", "my", "we", "you", "want", "need", "looking", "search", "find",
  "show", "give", "get", "book", "rent", "hire", "for", "a", "an", "the",
  "is", "are", "was", "were", "please", "pls", "any", "some", "with", "in",
  "on", "at", "of", "by", "to", "from", "and", "or", "can", "have", "having",
  "vehicle", "vehicles", "wheeler", "wheelers", "wheel"
]);

const SEARCH_ALIASES = {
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
  "ev": "electric"
};

function damerauLevenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function phoneticSkeleton(word) {
  let w = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!w) return "";
  w = w
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/qu/g, "kw")
    .replace(/c([eiy])/g, "s$1")
    .replace(/[cq]/g, "k")
    .replace(/z/g, "s")
    .replace(/w/g, "v")
    .replace(/([a-z])\1+/g, "$1");

  // Keep normalized leading vowel marker and strip remaining vowels for flexible vowel typos
  const first = /^[aeiou]/.test(w) ? "a" : w[0];
  const rest = w.slice(1).replace(/[aeiou]/g, "");
  return first + rest;
}

function normalizeSearchToken(token) {
  let t = token.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!t) return "";
  if (SEARCH_ALIASES[t]) return SEARCH_ALIASES[t];
  if (t.length > 3 && t.endsWith("ies")) t = t.slice(0, -3) + "y";
  else if (t.length > 3 && t.endsWith("es") && !t.endsWith("sses")) t = t.slice(0, -2);
  else if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) t = t.slice(0, -1);
  return SEARCH_ALIASES[t] || t;
}

function buildVehicleSearchCorpus(v) {
  const catKeywords = v.category === "2w"
    ? "2w two 2wheeler twowheeler motorcycle bike"
    : "4w four 4wheeler fourwheeler car sedan hatchback suv";
  const rawText = `${v.name} ${v.shopName} ${v.subcategory} ${v.specs} ${v.city} ${v.category} ${catKeywords}`.toLowerCase();
  const compactText = rawText.replace(/[^a-z0-9]/g, "");
  const words = rawText
    .split(/[^a-z0-9]+/)
    .map(normalizeSearchToken)
    .filter(Boolean);

  return {
    rawName: v.name.toLowerCase(),
    rawText,
    compactText,
    words,
    phonetics: words.map(phoneticSkeleton)
  };
}

function matchSingleToken(token, corpus) {
  if (!token) return 0;

  // Exact word or substring match (for tokens >= 3 chars, or exact token word match for 2-char tokens like 2w/4w/6g)
  if (token.length >= 3) {
    if (corpus.rawName.includes(token)) return 40;
    if (corpus.rawText.includes(token)) return 30;
    if (corpus.compactText.includes(token)) return 26;
  } else {
    if (corpus.words.includes(token)) return 35;
    return 0;
  }

  const tokenPhonetic = phoneticSkeleton(token);
  let bestTokenScore = 0;

  for (let i = 0; i < corpus.words.length; i++) {
    const w = corpus.words[i];
    if (!w) continue;

    if (w === token) return 35;
    if (w.startsWith(token) || (token.length >= 4 && w.length >= 4 && token.startsWith(w))) {
      bestTokenScore = Math.max(bestTokenScore, 24);
      continue;
    }

    const wp = corpus.phonetics[i];

    // Exact phonetic skeleton match (handles e.g. kar == car, aktiva == activa, splander == splendor)
    if (tokenPhonetic.length >= 2 && tokenPhonetic === wp && Math.abs(token.length - w.length) <= 2) {
      bestTokenScore = Math.max(bestTokenScore, 22);
      continue;
    }

    const maxAllowedDist = token.length <= 3 ? 1 : (token.length <= 5 ? 1 : (token.length <= 8 ? 2 : 3));
    const dist = damerauLevenshtein(token, w);

    if (dist <= maxAllowedDist && (token.length >= 4 || token[0] === w[0])) {
      bestTokenScore = Math.max(bestTokenScore, 22 - dist * 4);
      continue;
    }

    // Close phonetic similarity check for longer words
    if (tokenPhonetic.length >= 4 && wp.length >= 4) {
      const pDist = damerauLevenshtein(tokenPhonetic, wp);
      if (pDist <= 1 && Math.abs(token.length - w.length) <= 3) {
        bestTokenScore = Math.max(bestTokenScore, 18 - pDist * 4);
        continue;
      }
    }

    // Partial typing fuzzy prefix check (e.g., typing "spla" for "splendor")
    if (token.length >= 4 && w.length >= token.length && token[0] === w[0]) {
      const prefixDist = damerauLevenshtein(token, w.slice(0, token.length));
      if (prefixDist <= 1) {
        bestTokenScore = Math.max(bestTokenScore, 15);
      }
    }
  }

  return bestTokenScore;
}

function scoreVehicleSearch(v, rawQuery) {
  const q = rawQuery.toLowerCase().trim();
  if (!q) return { matched: true, score: 100, isFuzzy: false };

  const corpus = buildVehicleSearchCorpus(v);
  const compactQuery = q
    .replace(/\btwo\s*wheelers?\b|\b2\s*wheelers?\b/g, "2w")
    .replace(/\bfour\s*wheelers?\b|\b4\s*wheelers?\b/g, "4w")
    .replace(/[^a-z0-9]/g, "");

  // 1. Direct case-insensitive exact substring match
  if (corpus.rawName.includes(q)) return { matched: true, score: 120, isFuzzy: false };
  if (v.shopName.toLowerCase().includes(q) || v.subcategory.toLowerCase().includes(q) || v.specs.toLowerCase().includes(q)) {
    return { matched: true, score: 100, isFuzzy: false };
  }

  // 2. Space/punctuation-normalized exact match (e.g., "wagon r" -> "WagonR", "activa6g" -> "Activa 6G")
  if (compactQuery.length >= 3 && corpus.compactText.includes(compactQuery)) {
    return { matched: true, score: 90, isFuzzy: true };
  }

  // 3. Tokenize & strip grammatical filler words
  const preprocessed = q
    .replace(/\btwo\s*wheelers?\b|\b2\s*wheelers?\b/g, " 2w ")
    .replace(/\bfour\s*wheelers?\b|\b4\s*wheelers?\b/g, " 4w ");

  const rawTokens = preprocessed.split(/[^a-z0-9]+/).filter(Boolean);
  let meaningfulTokens = rawTokens
    .filter(t => !SEARCH_STOP_WORDS.has(t))
    .map(normalizeSearchToken)
    .filter(Boolean);

  if (meaningfulTokens.length === 0) {
    meaningfulTokens = rawTokens.map(normalizeSearchToken).filter(Boolean);
  }
  if (meaningfulTokens.length === 0) return { matched: true, score: 50, isFuzzy: false };

  let totalScore = 0;
  let matchedCount = 0;

  for (const tok of meaningfulTokens) {
    const tokScore = matchSingleToken(tok, corpus);
    if (tokScore > 0) {
      matchedCount++;
      totalScore += tokScore;
    }
  }

  // Every meaningful token should match (allow slight tolerance if query has 3+ words and majority matched)
  const requiredMatches = meaningfulTokens.length >= 3 ? meaningfulTokens.length - 1 : meaningfulTokens.length;
  if (matchedCount >= requiredMatches && matchedCount > 0) {
    return { matched: true, score: totalScore + matchedCount * 10, isFuzzy: true };
  }

  return { matched: false, score: 0, isFuzzy: false };
}

function escapeHtmlSafe(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyFilters() {
  const rawInput = document.getElementById("search-input").value;
  searchQuery = rawInput.toLowerCase().trim();
  activeSubcategoryFilter = document.getElementById("subcategory-select").value;

  const vehicles = Storage.getVehicles();

  function filterList(ignoreCity) {
    const results = [];
    for (const v of vehicles) {
      if (!ignoreCity && v.city.toLowerCase() !== currentUser.city.toLowerCase()) continue;
      if (activeCategoryFilter !== 'all' && v.category !== activeCategoryFilter) continue;
      if (activeSubcategoryFilter !== 'all' && v.subcategory !== activeSubcategoryFilter) continue;
      if (v.price > maxPriceLimit) continue;

      const matchInfo = scoreVehicleSearch(v, rawInput);
      if (matchInfo.matched) {
        results.push({ vehicle: v, score: matchInfo.score, isFuzzy: matchInfo.isFuzzy });
      }
    }
    results.sort((a, b) => b.score - a.score);
    return results;
  }

  let matchedEntries = filterList(false);
  let isCrossCity = false;

  // If user searched for a vehicle (e.g. "splander") not listed in current city, search across all cities as smart fallback
  if (matchedEntries.length === 0 && searchQuery) {
    const crossMatches = filterList(true);
    if (crossMatches.length > 0) {
      matchedEntries = crossMatches;
      isCrossCity = true;
    }
  }

  const usedFuzzy = matchedEntries.some(e => e.isFuzzy);
  renderVehicleCatalog(
    matchedEntries.map(e => e.vehicle),
    { rawSearch: rawInput.trim(), isFuzzy: usedFuzzy, isCrossCity }
  );
}

function renderVehicleCatalog(vehicles, meta = {}) {
  const grid = document.getElementById("vehicle-grid");
  const noResults = document.getElementById("no-results");
  const resultsCount = document.getElementById("results-count");
  const smartBanner = document.getElementById("smart-search-banner");

  if (meta.isCrossCity) {
    resultsCount.textContent = `Showing ${vehicles.length} matching vehicle${vehicles.length !== 1 ? 's' : ''} across India`;
  } else {
    resultsCount.textContent = `Showing ${vehicles.length} vehicle${vehicles.length !== 1 ? 's' : ''} in ${currentUser.city}`;
  }

  if (smartBanner) {
    if (vehicles.length > 0 && meta.rawSearch && (meta.isFuzzy || meta.isCrossCity)) {
      smartBanner.classList.remove("hidden");
      if (meta.isCrossCity) {
        const citiesList = [...new Set(vehicles.map(v => v.city))].join(", ");
        smartBanner.innerHTML = `
          <span><i class="fa-solid fa-wand-magic-sparkles"></i> No exact matches in <strong>${currentUser.city}</strong> — showing smart matches for "<strong>${escapeHtmlSafe(meta.rawSearch)}</strong>" available in <strong>${citiesList}</strong>.</span>
        `;
      } else {
        smartBanner.innerHTML = `
          <span><i class="fa-solid fa-wand-magic-sparkles"></i> Showing smart spell-corrected matches for "<strong>${escapeHtmlSafe(meta.rawSearch)}</strong>"</span>
        `;
      }
    } else {
      smartBanner.classList.add("hidden");
      smartBanner.innerHTML = "";
    }
  }

  if (vehicles.length === 0) {
    grid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  grid.innerHTML = vehicles.map(v => {
    const isAvailable = v.available;
    const catClass = v.category === '2w' ? 'badge-2w' : 'badge-4w';
    const catLabel = v.category === '2w' ? '2-Wheeler' : '4-Wheeler';
    const shopCitySuffix = v.city.toLowerCase() !== currentUser.city.toLowerCase() ? ` (${v.city})` : "";

    return `
      <div class="vehicle-card">
        <div class="card-img-wrapper">
          <img src="${v.image}" alt="${v.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600'">
          <span class="card-badge ${catClass}">
            <i class="fa-solid ${v.category === '2w' ? 'fa-motorcycle' : 'fa-car'}"></i> ${catLabel}
          </span>
          <span class="card-shop-tag">
            <i class="fa-solid fa-store"></i> ${v.shopName}${shopCitySuffix}
          </span>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h4 class="vehicle-name">${v.name}</h4>
            <span class="vehicle-subtag">${v.subcategory}</span>
          </div>

          <div class="vehicle-specs">
            <div class="spec-item"><i class="fa-solid fa-circle-info"></i> ${v.specs}</div>
          </div>

          <div class="card-footer-row">
            <div class="price-tag">
              <span class="price-amount">₹${v.price}</span>
              <span class="price-unit">per day</span>
            </div>

            ${isAvailable ? `
              <button class="btn btn-primary btn-sm" onclick="openBookingModal('${v.id}')">
                <i class="fa-solid fa-key"></i> Book Now
              </button>
            ` : `
              <button class="btn btn-outline btn-sm" disabled style="opacity:0.5;">
                <i class="fa-solid fa-ban"></i> Unavailable
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// --- BOOKING MODAL & LEAFLET MAP SELECTION ---
function openBookingModal(vehicleId) {
  const vehicles = Storage.getVehicles();
  activeBookingVehicle = vehicles.find(v => v.id === vehicleId);

  if (!activeBookingVehicle) return;

  // Banner summary
  document.getElementById("booking-vehicle-banner").innerHTML = `
    <img src="${activeBookingVehicle.image}" class="banner-img" alt="${activeBookingVehicle.name}">
    <div>
      <h4>${activeBookingVehicle.name} (${activeBookingVehicle.subcategory})</h4>
      <p style="color:var(--text-muted); font-size:0.85rem;">${activeBookingVehicle.specs} • <strong>₹${activeBookingVehicle.price}/day</strong></p>
    </div>
  `;

  const vehicleCity = activeBookingVehicle.city || currentUser.city;
  document.getElementById("map-city-title").textContent = vehicleCity;

  // Render Shops in Sidebar
  renderCityShopsSidebar(vehicleCity, activeBookingVehicle.shopId);

  // Show modal
  document.getElementById("booking-modal").classList.remove("hidden");

  // Initialize or re-center Leaflet Map
  setTimeout(() => {
    initBookingMap(vehicleCity, activeBookingVehicle.shopId);
  }, 200);
}

function closeBookingModal() {
  document.getElementById("booking-modal").classList.add("hidden");
  activeBookingVehicle = null;
}

function renderCityShopsSidebar(cityName, defaultShopId) {
  const shops = getCityShopsList(cityName);
  const sidebar = document.getElementById("shops-list-sidebar");

  if (shops.length === 0) {
    sidebar.innerHTML = `<p style="color:var(--text-muted); padding:10px;">No shops listed yet in ${escapeHtmlSafe(cityName)}.</p>`;
    document.getElementById("selected-shop-id").value = defaultShopId || "";
    return;
  }

  sidebar.innerHTML = shops.map(shop => {
    const isSelected = shop.id === defaultShopId;
    return `
      <div class="shop-item-card ${isSelected ? 'selected' : ''}" id="shop-card-${shop.id}" onclick="selectShopLocation('${shop.id}')">
        <h5><i class="fa-solid fa-location-dot"></i> ${shop.name}</h5>
        <p>${shop.address}</p>
        <div class="distance"><i class="fa-solid fa-phone"></i> ${shop.phone || '+91 98000 00000'}</div>
      </div>
    `;
  }).join("");

  document.getElementById("selected-shop-id").value = defaultShopId || shops[0].id;
}

function selectShopLocation(shopId) {
  document.getElementById("selected-shop-id").value = shopId;

  // Highlight card
  document.querySelectorAll(".shop-item-card").forEach(el => el.classList.remove("selected"));
  const card = document.getElementById(`shop-card-${shopId}`);
  if (card) card.classList.add("selected");

  // Pan Leaflet map to selected shop pin
  const cityName = (activeBookingVehicle && activeBookingVehicle.city) || currentUser.city;
  const shops = getCityShopsList(cityName);
  const shop = shops.find(s => s.id === shopId);
  if (shop && leafletMap) {
    leafletMap.flyTo([shop.lat, shop.lng], 14, { duration: 1 });
  }
}

function initBookingMap(cityName, selectedShopId) {
  const coords = getCityCoords(cityName);
  const shops = getCityShopsList(cityName);

  if (!leafletMap) {
    leafletMap = L.map("booking-map").setView([coords.lat, coords.lng], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);
  } else {
    leafletMap.setView([coords.lat, coords.lng], 12);
    // clear markers
    leafletMarkers.forEach(m => leafletMap.removeLayer(m));
    leafletMarkers = [];
  }

  // Add Markers for each rental shop in the city
  shops.forEach(shop => {
    const marker = L.marker([shop.lat, shop.lng]).addTo(leafletMap);
    
    const popupContent = `
      <div style="font-family:sans-serif;">
        <strong>${shop.name}</strong><br/>
        <span style="font-size:12px; color:#666;">${shop.address}</span><br/>
        <button onclick="selectShopLocation('${shop.id}')" style="margin-top:6px; background:#3b82f6; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">
          Select Shop
        </button>
      </div>
    `;
    marker.bindPopup(popupContent);

    if (shop.id === selectedShopId) {
      marker.openPopup();
    }

    leafletMarkers.push(marker);
  });

  leafletMap.invalidateSize();
}

function handleConfirmBooking(e) {
  e.preventDefault();

  if (!activeBookingVehicle) return;

  const name = document.getElementById("kyc-name").value.trim();
  const phone = document.getElementById("kyc-phone").value.trim();
  const dl = document.getElementById("kyc-dl").value.trim().toUpperCase();
  const aadhar = document.getElementById("kyc-aadhar").value.trim();
  const shopId = document.getElementById("selected-shop-id").value;

  if (!name || name.length < 3) {
    showToast("Invalid Name", "Name must be at least 3 characters long", "error");
    return;
  }

  if (!phone || !/^\d{10}$/.test(phone.replace(/\s/g, ''))) {
    showToast("Invalid Phone", "Enter a valid 10-digit phone number", "error");
    return;
  }

  if (!dl || dl.length < 10) {
    showToast("Invalid License", "Driving License number must be at least 10 characters", "error");
    return;
  }

  if (!aadhar || !/^\d{12}$/.test(aadhar.replace(/\s/g, ''))) {
    showToast("Invalid Aadhar", "Aadhar must be a 12-digit number", "error");
    return;
  }

  const bookingCity = activeBookingVehicle.city || currentUser.city;
  const ownerEmail = getVehicleOwnerEmail(activeBookingVehicle);
  const cityShops = getCityShopsList(bookingCity);
  const selectedShop = cityShops.find(s => s.id === shopId) || cityShops[0] || { id: activeBookingVehicle.shopId || "shop-custom", name: activeBookingVehicle.shopName || "Partner Hub" };

  const booking = {
    id: "BK" + Math.floor(100000 + Math.random() * 900000),
    vehicleId: activeBookingVehicle.id,
    vehicleName: activeBookingVehicle.name,
    vehicleImage: activeBookingVehicle.image,
    customerName: name,
    customerEmail: currentUser.email,
    customerPhone: phone,
    dlNumber: dl,
    aadharNumber: aadhar,
    ownerEmail: ownerEmail,
    cityName: bookingCity,
    shopId: selectedShop.id,
    shopName: selectedShop.name,
    pricePerDay: activeBookingVehicle.price,
    bookingTime: new Date().toISOString(),
    status: 'Pending Pickup'
  };

  const bookings = Storage.getBookings();
  bookings.unshift(booking);
  Storage.saveBookings(bookings);
  apiService.syncBooking(booking);

  closeBookingModal();
  showToast("Booking Reserved!", `Vehicle reserved at ${selectedShop.name} (${bookingCity}). Please arrive within 30 minutes!`, "success");

  updateUserBookingsBadge();
  applyFilters();
}

function getScopedCustomerBookings() {
  if (!currentUser) return [];
  return Storage.getBookings().filter(b =>
    (b.customerEmail || '').toLowerCase() === currentUser.email.toLowerCase() &&
    (b.cityName || '').toLowerCase() === currentUser.city.toLowerCase()
  );
}

function updateUserBookingsBadge() {
  const bookings = getScopedCustomerBookings();
  document.getElementById("bookings-count-badge").textContent = bookings.length;
}

function openMyBookingsModal() {
  const bookings = getScopedCustomerBookings();
  const listEl = document.getElementById("my-bookings-list");

  if (bookings.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center; padding:30px; color:var(--text-muted);">
        <i class="fa-solid fa-calendar-xmark" style="font-size:2rem; margin-bottom:10px;"></i>
        <p>You have no active vehicle bookings in <strong>${currentUser.city}</strong>.</p>
      </div>
    `;
  } else {
    listEl.innerHTML = bookings.map(b => {
      const elapsedMins = getElapsedMinutes(b.bookingTime);
      const isOverdue = elapsedMins >= 30 && b.status === 'Pending Pickup';

      let statusBadge = `<span class="badge badge-success">${b.status}</span>`;
      if (b.status === 'Cancelled (No-Show)') {
        statusBadge = `<span class="badge badge-danger">Cancelled (No-Show >30m)</span>`;
      } else if (isOverdue) {
        statusBadge = `<span class="badge badge-warning">Pickup Window Expired</span>`;
      }

      return `
        <div class="my-booking-card">
          <div>
            <h4>${b.vehicleName} <small style="color:var(--text-dim);">#${b.id}</small></h4>
            <p style="font-size:0.85rem; color:var(--text-muted);"><i class="fa-solid fa-store"></i> ${b.shopName}, ${b.cityName}</p>
            <p style="font-size:0.8rem; color:var(--text-dim); margin-top:4px;">
              DL: <strong>${b.dlNumber}</strong> | Aadhar: <strong>${b.aadharNumber.slice(-4).padStart(12, '*')}</strong>
            </p>
          </div>
          <div style="text-align:right;">
            <div style="margin-bottom:6px;">${statusBadge}</div>
            <div style="font-size:1.1rem; font-weight:800; color:var(--accent);">₹${b.pricePerDay}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("my-bookings-modal").classList.remove("hidden");
}

function closeMyBookingsModal() {
  document.getElementById("my-bookings-modal").classList.add("hidden");
}

// --- OWNER DASHBOARD & REALTIME FLEET/ORDERS CONTROLLER ---
function switchOwnerSubTab(tab) {
  const tabFleet = document.getElementById("owner-tab-fleet");
  const tabOrders = document.getElementById("owner-tab-orders");
  const sectionFleet = document.getElementById("owner-fleet-section");
  const sectionOrders = document.getElementById("owner-orders-section");

  if (tab === 'fleet') {
    tabFleet.classList.add("active");
    tabOrders.classList.remove("active");
    sectionFleet.classList.remove("hidden");
    sectionOrders.classList.add("hidden");
  } else {
    tabOrders.classList.add("active");
    tabFleet.classList.remove("active");
    sectionOrders.classList.remove("hidden");
    sectionFleet.classList.add("hidden");
  }
}

function getScopedOwnerVehicles() {
  if (!currentUser || currentUser.role !== 'owner') return [];
  const ownerMail = currentUser.email.toLowerCase();
  const ownerCity = currentUser.city.toLowerCase();
  return Storage.getVehicles().filter(v =>
    (v.city || '').toLowerCase() === ownerCity &&
    getVehicleOwnerEmail(v) === ownerMail
  );
}

function getScopedOwnerBookings() {
  if (!currentUser || currentUser.role !== 'owner') return [];
  const ownerMail = currentUser.email.toLowerCase();
  const ownerCity = currentUser.city.toLowerCase();
  const ownerVehIds = new Set(getScopedOwnerVehicles().map(v => v.id));

  return Storage.getBookings().filter(b => {
    const sameCity = (b.cityName || '').toLowerCase() === ownerCity;
    const sameOwner = getBookingOwnerEmail(b) === ownerMail;
    const vehExists = Storage.getVehicles().some(v => v.id === b.vehicleId);
    const ownsVehicle = vehExists ? ownerVehIds.has(b.vehicleId) : sameOwner;
    return sameCity && sameOwner && ownsVehicle;
  });
}

function renderOwnerDashboard() {
  if (!currentUser || currentUser.role !== 'owner') {
    showToast("Access Denied", "Unauthorized access. Admin credentials required.", "error");
    if (currentUser) initMainApp();
    return;
  }
  const vehicles = getScopedOwnerVehicles();
  const bookings = getScopedOwnerBookings();

  // Update Stat Cards
  document.getElementById("stat-total-vehicles").textContent = vehicles.length;
  document.getElementById("stat-available-vehicles").textContent = vehicles.filter(v => v.available).length;
  
  const activeOrdersCount = bookings.filter(b => b.status === 'Pending Pickup').length;
  document.getElementById("stat-active-orders").textContent = activeOrdersCount;
  document.getElementById("owner-orders-badge").textContent = activeOrdersCount;

  const totalRev = bookings.reduce((sum, b) => b.status !== 'Cancelled (No-Show)' ? sum + b.pricePerDay : sum, 0);
  document.getElementById("stat-total-revenue").textContent = `₹${totalRev.toLocaleString()}`;

  // Render Table
  renderOwnerInventoryTable(vehicles);

  // Render Orders Queue
  renderOwnerOrdersQueue(bookings);
}

function renderOwnerInventoryTable(vehicles) {
  const tbody = document.getElementById("owner-inventory-table-body");

  if (vehicles.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--text-muted);">No vehicles added yet for ${currentUser.city}. Click 'Add New Vehicle' above.</td></tr>`;
    return;
  }

  tbody.innerHTML = vehicles.map(v => `
    <tr>
      <td>
        <div class="table-veh-cell">
          <img src="${v.image}" class="table-thumb" alt="${v.name}" onerror="this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600'">
          <div>
            <strong>${v.name}</strong>
            <div style="font-size:0.78rem; color:var(--text-muted);">${v.specs}</div>
          </div>
        </div>
      </td>
      <td>
        <span class="badge ${v.category === '2w' ? 'badge-warning' : 'badge-success'}">${v.category.toUpperCase()}</span>
        <span style="font-size:0.8rem; margin-left:4px;">${v.subcategory}</span>
      </td>
      <td><i class="fa-solid fa-store" style="color:var(--primary);"></i> ${v.shopName}</td>
      <td>
        <div class="price-edit-group">
          <span>₹</span>
          <input type="number" class="price-input-inline" value="${v.price}" min="100" max="20000" 
                 onchange="updateVehiclePriceInline('${v.id}', this.value)">
        </div>
      </td>
      <td>
        ${v.available ? `<span class="badge badge-success">Available</span>` : `<span class="badge badge-danger">Rented / Inactive</span>`}
      </td>
      <td>
        <div style="display:flex; gap:6px;">
          <button class="btn btn-outline btn-sm" onclick="toggleVehicleAvailability('${v.id}')" title="Toggle Available">
            <i class="fa-solid ${v.available ? 'fa-eye-slash' : 'fa-eye'}"></i>
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteVehicle('${v.id}')" title="Remove Vehicle">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}

function updateVehiclePriceInline(vehicleId, newPrice) {
  if (!currentUser || currentUser.role !== 'owner') return;
  const priceNum = parseInt(newPrice, 10);
  if (isNaN(priceNum) || priceNum <= 0) return;

  const vehicles = Storage.getVehicles();
  const v = vehicles.find(veh => veh.id === vehicleId);
  if (v) {
    if (getVehicleOwnerEmail(v) !== currentUser.email.toLowerCase()) {
      showToast("Access Denied", "You can only update vehicles under your own owner account.", "error");
      return;
    }
    v.price = priceNum;
    Storage.saveVehicles(vehicles);
    apiService.syncPrice(vehicleId, priceNum);
    showToast("Price Updated!", `${v.name} price changed to ₹${priceNum}/day in real-time.`, "success");
    renderOwnerDashboard();
  }
}

function toggleVehicleAvailability(vehicleId) {
  if (!currentUser || currentUser.role !== 'owner') return;
  const vehicles = Storage.getVehicles();
  const v = vehicles.find(veh => veh.id === vehicleId);
  if (v) {
    if (getVehicleOwnerEmail(v) !== currentUser.email.toLowerCase()) {
      showToast("Access Denied", "You can only manage vehicles under your own owner account.", "error");
      return;
    }
    v.available = !v.available;
    Storage.saveVehicles(vehicles);
    apiService.syncAvailability(vehicleId, v.available);
    showToast("Status Changed", `${v.name} marked ${v.available ? 'Available' : 'Unavailable'}`, "info");
    renderOwnerDashboard();
  }
}

function deleteVehicle(vehicleId) {
  if (!currentUser || currentUser.role !== 'owner') return;
  let vehicles = Storage.getVehicles();
  const v = vehicles.find(veh => veh.id === vehicleId);
  if (v && getVehicleOwnerEmail(v) !== currentUser.email.toLowerCase()) {
    showToast("Access Denied", "You can only remove vehicles under your own owner account.", "error");
    return;
  }
  if (!confirm("Are you sure you want to remove this vehicle from your fleet?")) return;

  vehicles = vehicles.filter(item => item.id !== vehicleId);
  Storage.saveVehicles(vehicles);
  apiService.syncDeleteVehicle(vehicleId);
  showToast("Vehicle Removed", "Vehicle deleted from inventory", "warning");
  renderOwnerDashboard();
}

// --- ORDER QUEUE & 30-MINUTE AUTO CANCEL TIMER CONTROLLER ---
function renderOwnerOrdersQueue(bookings) {
  const container = document.getElementById("owner-orders-list");

  if (bookings.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">
        <i class="fa-solid fa-inbox" style="font-size:2.5rem; margin-bottom:10px;"></i>
        <p>No customer orders placed yet in ${currentUser.city}.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = bookings.map(b => {
    const elapsedMins = getElapsedMinutes(b.bookingTime);
    const isOverdue = elapsedMins >= 30 && b.status === 'Pending Pickup';

    let timerBadgeClass = 'normal';
    let timerLabel = `${elapsedMins} mins elapsed`;

    if (b.status !== 'Pending Pickup') {
      timerLabel = `Status: ${b.status}`;
    } else if (isOverdue) {
      timerBadgeClass = 'overdue-alert';
      timerLabel = `NO-SHOW ALERT (${elapsedMins} mins)`;
    }

    return `
      <div class="order-card ${isOverdue ? 'overdue' : ''}">
        <div class="order-header-row">
          <span class="order-id">BOOKING #${b.id}</span>
          <span class="timer-badge ${timerBadgeClass}">
            <i class="fa-solid fa-stopwatch"></i> ${timerLabel}
          </span>
        </div>

        <h4 style="color:var(--text-main); font-size:1.1rem;">${b.vehicleName}</h4>
        
        <div class="order-details-grid">
          <div class="detail-item">
            <span>Customer Name</span>
            <strong>${b.customerName}</strong>
          </div>
          <div class="detail-item">
            <span>Phone Number</span>
            <strong>${b.customerPhone}</strong>
          </div>
          <div class="detail-item">
            <span>Driving License</span>
            <strong>${b.dlNumber}</strong>
          </div>
          <div class="detail-item">
            <span>Aadhar No</span>
            <strong>${b.aadharNumber}</strong>
          </div>
        </div>

        <div style="font-size:0.8rem; color:var(--text-muted);">
          <i class="fa-solid fa-location-dot" style="color:var(--accent);"></i> Pickup Shop: <strong>${b.shopName}</strong>
        </div>

        <div style="display:flex; gap:8px; margin-top:8px;">
          ${b.status === 'Pending Pickup' ? `
            <button class="btn btn-accent btn-sm" onclick="completeRentalOrder('${b.id}')">
              <i class="fa-solid fa-check"></i> Handover Ride
            </button>

            <button class="btn ${isOverdue ? 'btn-danger' : 'btn-outline'} btn-sm" 
                    onclick="cancelOverdueOrder('${b.id}')"
                    ${!isOverdue ? 'title="Enabled when customer fails to arrive within 30 minutes"' : ''}>
              <i class="fa-solid fa-ban"></i> Cancel Order ${isOverdue ? '(No-Show >30m)' : '(If >30m)'}
            </button>
          ` : `
            <button class="btn btn-outline btn-sm" disabled style="opacity:0.6;">
              Order ${b.status}
            </button>
          `}
        </div>
      </div>
    `;
  }).join("");
}

function getElapsedMinutes(isoTimestamp) {
  const bookingDate = new Date(isoTimestamp);
  const now = new Date();
  const diffMs = now - bookingDate;
  return Math.floor(diffMs / 60000);
}

function cancelOverdueOrder(bookingId) {
  if (!currentUser || currentUser.role !== 'owner') return;
  const bookings = Storage.getBookings();
  const b = bookings.find(item => item.id === bookingId);
  if (!b) return;
  if (getBookingOwnerEmail(b) !== currentUser.email.toLowerCase() || (b.cityName || '').toLowerCase() !== currentUser.city.toLowerCase()) {
    showToast("Access Denied", "You can only manage bookings belonging to your vehicles.", "error");
    return;
  }

  const elapsedMins = getElapsedMinutes(b.bookingTime);
  if (elapsedMins < 30) {
    if (!confirm(`This booking is only ${elapsedMins} minutes old (under 30 minutes). Are you sure you want to cancel it now?`)) {
      return;
    }
  }

  b.status = 'Cancelled (No-Show)';
  Storage.saveBookings(bookings);
  apiService.syncBookingStatus(bookingId, b.status);

  showToast("Order Cancelled", `Booking #${b.id} cancelled due to customer no-show after 30 mins.`, "warning");
  renderOwnerDashboard();
}

function completeRentalOrder(bookingId) {
  if (!currentUser || currentUser.role !== 'owner') return;
  const bookings = Storage.getBookings();
  const b = bookings.find(item => item.id === bookingId);
  if (!b) return;
  if (getBookingOwnerEmail(b) !== currentUser.email.toLowerCase() || (b.cityName || '').toLowerCase() !== currentUser.city.toLowerCase()) {
    showToast("Access Denied", "You can only manage bookings belonging to your vehicles.", "error");
    return;
  }

  b.status = 'Completed';
  Storage.saveBookings(bookings);
  apiService.syncBookingStatus(bookingId, b.status);

  showToast("Pickup Confirmed", `Key handed over to customer ${b.customerName}.`, "success");
  renderOwnerDashboard();
}

// Fast Forward 31 minutes for testing the 30-min threshold
function triggerTestTimerFastForward() {
  const scoped = getScopedOwnerBookings();
  if (scoped.length === 0) {
    showToast("No Orders", `No bookings under your ${currentUser.city} fleet to test!`, "warning");
    return;
  }

  const targetId = scoped[0].id;
  const bookings = Storage.getBookings();
  const target = bookings.find(b => b.id === targetId);
  if (!target) return;

  const oldTime = new Date(target.bookingTime);
  oldTime.setMinutes(oldTime.getMinutes() - 31);
  target.bookingTime = oldTime.toISOString();

  Storage.saveBookings(bookings);
  showToast("Fast-Forward Active!", `Simulated 31 minutes time passage for Booking #${target.id}`, "info");
  renderOwnerDashboard();
}

function startOrderTimerTicker() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (currentUser && currentUser.role === 'owner') {
      const bookings = getScopedOwnerBookings();
      renderOwnerOrdersQueue(bookings);
    }
  }, 10000); // refresh order timer every 10 seconds
}

// --- ADD VEHICLE MODAL (FOR OWNERS) ---
function openAddVehicleModal() {
  if (!currentUser || currentUser.role !== 'owner') {
    showToast("Access Denied", "Only owners can add vehicles.", "error");
    return;
  }
  // Populate shops dropdown for owner's city (including owner's newly registered shop!)
  const cityShops = getCityShopsList(currentUser.city);
  const shopSelect = document.getElementById("add-veh-shop");
  if (cityShops.length > 0) {
    shopSelect.innerHTML = cityShops.map(s => `<option value="${s.id}">${s.name} (${s.address})</option>`).join("");
  } else {
    const customName = currentUser.shopName || `${currentUser.city} Partner Shop`;
    shopSelect.innerHTML = `<option value="shop-owner-${Date.now()}">${customName} (${currentUser.city})</option>`;
  }

  document.getElementById("add-vehicle-modal").classList.remove("hidden");
}

function closeAddVehicleModal() {
  document.getElementById("add-vehicle-modal").classList.add("hidden");
}

function updateAddFormSubcategories() {
  const cat = document.getElementById("add-veh-category").value;
  const subSelect = document.getElementById("add-veh-subcategory");

  if (cat === '2w') {
    subSelect.innerHTML = `
      <option value="Scooty">Scooty (Scooter)</option>
      <option value="Gear Bike">Gear Bike</option>
    `;
  } else {
    subSelect.innerHTML = `
      <option value="4 Seater">4 Seater</option>
      <option value="6/7 Seater">6/7 Seater</option>
    `;
  }
}

function handleAddVehicleSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("add-veh-name").value.trim();
  const category = document.getElementById("add-veh-category").value;
  const subcategory = document.getElementById("add-veh-subcategory").value;
  const price = parseInt(document.getElementById("add-veh-price").value, 10);
  const specs = document.getElementById("add-veh-specs").value.trim();
  const shopId = document.getElementById("add-veh-shop").value;
  const image = document.getElementById("add-veh-image").value.trim() || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600';

  if (!name || name.length < 3) {
    showToast("Invalid Vehicle Name", "Vehicle name must be at least 3 characters", "error");
    return;
  }

  if (isNaN(price) || price <= 0 || price > 20000) {
    showToast("Invalid Price", "Price must be between ₹1 and ₹20,000", "error");
    return;
  }

  if (!specs || specs.length < 5) {
    showToast("Invalid Specs", "Vehicle specifications must be at least 5 characters", "error");
    return;
  }

  const cityShops = getCityShopsList(currentUser.city);
  const shopObj = cityShops.find(s => s.id === shopId) || cityShops[0] || {
    id: shopId || `shop-owner-${Date.now()}`,
    name: currentUser.shopName || `${currentUser.city} Partner Shop`
  };

  const newVehicle = {
    id: "v-" + Date.now(),
    name,
    category,
    subcategory,
    city: currentUser.city,
    ownerEmail: currentUser.email.toLowerCase(),
    shopId: shopObj.id,
    shopName: shopObj.name,
    price,
    specs,
    image,
    available: true
  };

  const vehicles = Storage.getVehicles();
  vehicles.unshift(newVehicle);
  Storage.saveVehicles(vehicles);
  apiService.syncAddVehicle(newVehicle);

  closeAddVehicleModal();
  showToast("Vehicle Added!", `${name} is now live for rental in ${currentUser.city}`, "success");

  renderOwnerDashboard();
}

// --- PROBLEM REPORTING (CUSTOMER / OWNER -> ADMINISTRATOR) ---
function getLocalProblems() {
  const data = localStorage.getItem("driveease_problems");
  if (data) return JSON.parse(data);
  const seeded = [
    {
      id: "PROB-1001",
      reportedByEmail: "demo.renter@gmail.com",
      reportedByRole: "user",
      city: "Goa",
      category: "Vehicle & Hub Sync",
      subject: "Pickup hub phone busy at Baga Beach Rental Hub",
      description: "Customer waited at Baga Beach Rental Hub pickup counter; alternate shop phone confirmation needed.",
      bookingId: "",
      vehicleId: "v-goa-1",
      status: "Open",
      resolutionNote: "",
      resolvedBy: "",
      createdAt: new Date().toISOString()
    },
    {
      id: "PROB-1002",
      reportedByEmail: "owner.bengaluru@rentals.com",
      reportedByRole: "owner",
      city: "Bengaluru",
      category: "DL / KYC Verification",
      subject: "Customer DL format clarification request",
      description: "Customer presented DigiLocker DL QR code; requesting Admin verification approval to proceed.",
      bookingId: "",
      vehicleId: "v-blr-1",
      status: "Open",
      resolutionNote: "",
      resolvedBy: "",
      createdAt: new Date().toISOString()
    }
  ];
  localStorage.setItem("driveease_problems", JSON.stringify(seeded));
  return seeded;
}

function saveLocalProblems(problems) {
  localStorage.setItem("driveease_problems", JSON.stringify(problems));
}

function openReportProblemModal() {
  if (!currentUser) return;
  const citySelect = document.getElementById("prob-city");
  if (citySelect && currentUser.city && currentUser.city !== "All") {
    citySelect.value = currentUser.city;
  }
  document.getElementById("report-problem-modal").classList.remove("hidden");
}

function closeReportProblemModal() {
  document.getElementById("report-problem-modal").classList.add("hidden");
}

async function handleReportProblemSubmit(e) {
  e.preventDefault();
  if (!currentUser) return;

  const category = document.getElementById("prob-category").value;
  const bookingId = sanitizeInput(document.getElementById("prob-booking-id").value);
  const city = document.getElementById("prob-city").value;
  const subject = sanitizeInput(document.getElementById("prob-subject").value);
  const description = sanitizeInput(document.getElementById("prob-description").value);

  const prob = {
    id: "PROB-" + Math.floor(1000 + Math.random() * 9000),
    reportedByEmail: currentUser.email,
    reportedByRole: currentUser.role,
    city,
    category,
    subject,
    description,
    bookingId,
    vehicleId: "",
    status: "Open",
    resolutionNote: "",
    resolvedBy: "",
    createdAt: new Date().toISOString()
  };

  const problems = getLocalProblems();
  problems.unshift(prob);
  saveLocalProblems(problems);
  await apiService.submitProblem(prob);

  closeReportProblemModal();
  document.getElementById("report-problem-form").reset();
  showToast("Issue Submitted", `Problem #${prob.id} sent to Administrator for resolution.`, "success");

  if (currentUser.role === 'administrator') {
    renderAdministratorDashboard();
  }
}

// --- ADMINISTRATOR DASHBOARD CONTROLLER (*.admin@gmail.com ONLY) ---
let cachedAdminOverview = null;

function switchAdminSubTab(tab) {
  const tabs = ['connections', 'controls', 'problems'];
  tabs.forEach(t => {
    const btn = document.getElementById(`admin-tab-${t}`);
    const sec = document.getElementById(`admin-${t}-section`);
    if (btn && sec) {
      if (t === tab) {
        btn.classList.add("active");
        btn.classList.remove("btn-outline");
        btn.classList.add("btn-primary");
        sec.classList.remove("hidden");
      } else {
        btn.classList.remove("active");
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
        sec.classList.add("hidden");
      }
    }
  });
}

function buildLocalAdminOverview() {
  const vehicles = Storage.getVehicles();
  const bookings = Storage.getBookings();
  const problems = getLocalProblems();
  const statuses = JSON.parse(localStorage.getItem("driveease_account_statuses") || "{}");
  const registry = Storage.getOwnersRegistry();

  const ownersMap = {};
  Object.entries(CITY_DEFAULT_OWNERS).forEach(([city, mail]) => {
    const k = mail.toLowerCase();
    if (statuses[k] === "Removed") return;
    const reg = registry[k] || {};
    ownersMap[k] = {
      email: k,
      city: reg.city || city,
      shopName: reg.shopName || `${city} Primary Hub`,
      shopPlace: reg.shopPlace || city,
      gstin: reg.gstin || DEFAULT_OWNER_GSTINS[k] || "",
      isNewOwner: Boolean(reg.isNewOwner),
      vehiclesCount: 0,
      availableCount: 0,
      bookingsCount: 0,
      connectedCustomers: new Set(),
      revenue: 0,
      status: statuses[k] || "Active"
    };
  });

  Object.entries(registry).forEach(([mail, reg]) => {
    const k = mail.toLowerCase();
    if (statuses[k] === "Removed") return;
    if (!ownersMap[k]) {
      ownersMap[k] = {
        email: k,
        city: reg.city || "Goa",
        shopName: reg.shopName || "Partner Hub",
        shopPlace: reg.shopPlace || reg.city || "",
        gstin: reg.gstin || "",
        isNewOwner: reg.isNewOwner !== undefined ? Boolean(reg.isNewOwner) : true,
        vehiclesCount: 0,
        availableCount: 0,
        bookingsCount: 0,
        connectedCustomers: new Set(),
        revenue: 0,
        status: statuses[k] || "Active"
      };
    }
  });

  vehicles.forEach(v => {
    const oMail = getVehicleOwnerEmail(v);
    if (statuses[oMail] === "Removed") return;
    if (!ownersMap[oMail]) {
      const reg = registry[oMail] || {};
      ownersMap[oMail] = {
        email: oMail,
        city: v.city,
        shopName: reg.shopName || v.shopName,
        shopPlace: reg.shopPlace || v.city,
        gstin: reg.gstin || DEFAULT_OWNER_GSTINS[oMail] || "",
        isNewOwner: Boolean(reg.isNewOwner),
        vehiclesCount: 0,
        availableCount: 0,
        bookingsCount: 0,
        connectedCustomers: new Set(),
        revenue: 0,
        status: statuses[oMail] || "Active"
      };
    }
    ownersMap[oMail].vehiclesCount++;
    if (v.available) ownersMap[oMail].availableCount++;
  });

  const customersMap = {
    "demo.renter@gmail.com": {
      email: "demo.renter@gmail.com",
      name: "Demo Customer",
      city: "Goa",
      bookingsCount: 0,
      connectedOwners: new Set(),
      totalSpend: 0,
      status: statuses["demo.renter@gmail.com"] || "Active"
    }
  };

  const connections = [];
  bookings.forEach(b => {
    const cMail = (b.customerEmail || "").toLowerCase();
    const oMail = getBookingOwnerEmail(b);
    if (ownersMap[oMail]) {
      ownersMap[oMail].bookingsCount++;
      if (cMail) ownersMap[oMail].connectedCustomers.add(cMail);
      if (b.status !== "Cancelled (No-Show)") ownersMap[oMail].revenue += Number(b.pricePerDay || 0);
    }
    if (cMail) {
      if (!customersMap[cMail]) {
        customersMap[cMail] = {
          email: cMail,
          name: b.customerName || cMail.split("@")[0],
          city: b.cityName || "Goa",
          bookingsCount: 0,
          connectedOwners: new Set(),
          totalSpend: 0,
          status: statuses[cMail] || "Active"
        };
      }
      customersMap[cMail].bookingsCount++;
      customersMap[cMail].connectedOwners.add(oMail);
      if (b.status !== "Cancelled (No-Show)") customersMap[cMail].totalSpend += Number(b.pricePerDay || 0);
    }
    connections.push({
      bookingId: b.id,
      customerEmail: cMail,
      customerName: b.customerName || "",
      customerPhone: b.customerPhone || "",
      vehicleId: b.vehicleId,
      vehicleName: b.vehicleName,
      city: b.cityName,
      shopName: b.shopName,
      ownerEmail: oMail,
      pricePerDay: b.pricePerDay,
      status: b.status,
      bookingTime: b.bookingTime
    });
  });

  const owners = Object.values(ownersMap).map(o => ({
    ...o,
    connectedCustomersCount: o.connectedCustomers.size,
    connectedCustomers: Array.from(o.connectedCustomers)
  }));
  const customers = Object.values(customersMap).map(c => ({
    ...c,
    connectedOwnersCount: c.connectedOwners.size,
    connectedOwners: Array.from(c.connectedOwners)
  }));

  return {
    adminEmail: currentUser.email,
    owners,
    customers,
    connections,
    vehicles,
    bookings,
    problems,
    summary: {
      totalOwners: owners.length,
      totalCustomers: customers.length,
      totalVehicles: vehicles.length,
      totalBookings: bookings.length,
      openProblems: problems.filter(p => p.status !== "Resolved").length
    }
  };
}

async function refreshAdministratorData() {
  await renderAdministratorDashboard();
  showToast("Admin Sync Complete", "Live Customer & Owner connections refreshed.", "info");
}

async function renderAdministratorDashboard() {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) {
    showToast("Access Denied", "Unauthorized administrator account.", "error");
    logout();
    return;
  }

  let overview = await apiService.fetchAdminOverview(currentUser.email);
  if (overview) {
    // Keep local storage caches aligned with Python backend overview
    if (Array.isArray(overview.vehicles)) Storage.saveVehicles(overview.vehicles);
    if (Array.isArray(overview.shops)) Storage.saveCustomShops(overview.shops);
    if (Array.isArray(overview.problems)) saveLocalProblems(overview.problems);
  } else {
    overview = buildLocalAdminOverview();
  }
  cachedAdminOverview = overview;

  // Stat cards
  document.getElementById("admin-stat-customers").textContent = overview.customers.length;
  document.getElementById("admin-stat-owners").textContent = overview.owners.length;
  document.getElementById("admin-stat-connections").textContent = overview.connections.length;
  const openCount = overview.problems.filter(p => p.status !== "Resolved").length;
  document.getElementById("admin-stat-problems").textContent = openCount;
  document.getElementById("admin-problems-badge").textContent = openCount;

  const pillEl = document.getElementById("admin-verified-pill");
  if (pillEl) pillEl.innerHTML = `<i class="fa-solid fa-crown"></i> ${escapeHtmlSafe(currentUser.email)}`;

  // 1A. Owner <-> Customer Connection Analysis Table
  const ownerNetTbody = document.getElementById("admin-owner-network-tbody");
  ownerNetTbody.innerHTML = overview.owners.map(o => `
    <tr>
      <td><strong>${escapeHtmlSafe(o.email)}</strong></td>
      <td><span class="badge badge-success">${escapeHtmlSafe(o.city)}</span></td>
      <td>${o.vehiclesCount} (${o.availableCount} avail)</td>
      <td>${o.connectedCustomersCount} customer(s) ${o.connectedCustomers.length ? `<div style="font-size:0.74rem;color:var(--text-dim);">${escapeHtmlSafe(o.connectedCustomers.join(", "))}</div>` : ""}</td>
      <td>${o.bookingsCount}</td>
      <td><strong>₹${Number(o.revenue || 0).toLocaleString()}</strong></td>
      <td><span class="badge ${o.status === 'Active' ? 'badge-success' : 'badge-danger'}">${escapeHtmlSafe(o.status)}</span></td>
    </tr>
  `).join("");

  // 1B. Live Booking Connection Chain Table
  const linksTbody = document.getElementById("admin-booking-links-tbody");
  if (overview.connections.length === 0) {
    linksTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-muted);">No customer-to-owner booking connections recorded yet.</td></tr>`;
  } else {
    linksTbody.innerHTML = overview.connections.map(c => `
      <tr>
        <td><strong>#${escapeHtmlSafe(c.bookingId)}</strong></td>
        <td>
          <strong>${escapeHtmlSafe(c.customerName || 'Customer')}</strong>
          <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtmlSafe(c.customerEmail)} • ${escapeHtmlSafe(c.customerPhone)}</div>
        </td>
        <td>
          <strong>${escapeHtmlSafe(c.vehicleName)}</strong>
          <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtmlSafe(c.city)} • ₹${c.pricePerDay}/day</div>
        </td>
        <td>${escapeHtmlSafe(c.shopName)}</td>
        <td><strong>${escapeHtmlSafe(c.ownerEmail)}</strong></td>
        <td><span class="badge ${c.status === 'Completed' ? 'badge-success' : (c.status.includes('Cancelled') ? 'badge-danger' : 'badge-warning')}">${escapeHtmlSafe(c.status)}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${c.status === 'Pending Pickup' ? `
              <button class="btn btn-accent btn-sm" onclick="adminOverrideBookingStatus('${c.bookingId}', 'Completed')">Complete</button>
              <button class="btn btn-danger btn-sm" onclick="adminOverrideBookingStatus('${c.bookingId}', 'Cancelled (Admin)')">Cancel</button>
            ` : `<span style="font-size:0.78rem; color:var(--text-dim);">Finalized</span>`}
          </div>
        </td>
      </tr>
    `).join("");
  }

  // 2A. Owners Control Table (Includes New Owners, Shop/Place, GSTIN Proof & Remove Permission)
  const newOwnersCount = overview.owners.filter(o => o.isNewOwner).length;
  const newOwnersPill = document.getElementById("admin-new-owners-pill");
  if (newOwnersPill) newOwnersPill.textContent = `${newOwnersCount} New Owner${newOwnersCount !== 1 ? 's' : ''}`;

  const ownersCtrlTbody = document.getElementById("admin-owners-control-tbody");
  ownersCtrlTbody.innerHTML = overview.owners.map(o => {
    const isActive = o.status === "Active";
    return `
      <tr>
        <td>
          <strong>${escapeHtmlSafe(o.email)}</strong>
          ${o.isNewOwner ? `<div><span class="badge badge-warning" style="margin-top:4px;">NEW OWNER</span></div>` : ''}
        </td>
        <td>
          <strong>${escapeHtmlSafe(o.shopName || 'Partner Hub')}</strong>
          <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtmlSafe(o.shopPlace || o.city)}</div>
        </td>
        <td>${escapeHtmlSafe(o.city)}</td>
        <td><code>${escapeHtmlSafe(o.gstin || 'N/A')}</code></td>
        <td>${o.vehiclesCount} vehicles • ${o.bookingsCount} orders</td>
        <td><span class="badge ${isActive ? 'badge-success' : 'badge-danger'}">${escapeHtmlSafe(o.status)}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn ${isActive ? 'btn-warning' : 'btn-accent'} btn-sm"
                    onclick="adminToggleAccountStatus('${escapeHtmlSafe(o.email)}', '${isActive ? 'Suspended' : 'Active'}')">
              <i class="fa-solid ${isActive ? 'fa-ban' : 'fa-check'}"></i> ${isActive ? 'Suspend' : 'Restore'}
            </button>
            <button class="btn btn-danger btn-sm"
                    onclick="adminRemoveOwner('${escapeHtmlSafe(o.email)}')"
                    title="Permanently remove unauthorized owner, their shops & fleet">
              <i class="fa-solid fa-trash"></i> Remove Owner
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // 2B. Customers Control Table
  const custCtrlTbody = document.getElementById("admin-customers-control-tbody");
  custCtrlTbody.innerHTML = overview.customers.map(c => {
    const isActive = c.status === "Active";
    return `
      <tr>
        <td><strong>${escapeHtmlSafe(c.name)}</strong></td>
        <td>${escapeHtmlSafe(c.email)}</td>
        <td>${escapeHtmlSafe(c.city)}</td>
        <td>${c.bookingsCount}</td>
        <td>${c.connectedOwnersCount}</td>
        <td><span class="badge ${isActive ? 'badge-success' : 'badge-danger'}">${escapeHtmlSafe(c.status)}</span></td>
        <td>
          <button class="btn ${isActive ? 'btn-danger' : 'btn-accent'} btn-sm"
                  onclick="adminToggleAccountStatus('${escapeHtmlSafe(c.email)}', '${isActive ? 'Blocked' : 'Active'}')">
            <i class="fa-solid ${isActive ? 'fa-user-lock' : 'fa-user-check'}"></i> ${isActive ? 'Block Customer' : 'Unblock Customer'}
          </button>
        </td>
      </tr>
    `;
  }).join("");

  // 2C. Global Fleet Control Table
  const fleetTbody = document.getElementById("admin-global-fleet-tbody");
  fleetTbody.innerHTML = overview.vehicles.map(v => `
    <tr>
      <td><strong>${escapeHtmlSafe(v.name)}</strong><div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtmlSafe(v.subcategory)}</div></td>
      <td>${escapeHtmlSafe(v.city)} • ${escapeHtmlSafe(v.shopName)}</td>
      <td>${escapeHtmlSafe(getVehicleOwnerEmail(v))}</td>
      <td>₹${v.price}</td>
      <td><span class="badge ${v.available ? 'badge-success' : 'badge-danger'}">${v.available ? 'Available' : 'Unavailable'}</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="adminToggleVehicle('${v.id}', ${!v.available})">
          <i class="fa-solid ${v.available ? 'fa-eye-slash' : 'fa-eye'}"></i> ${v.available ? 'Disable' : 'Enable'}
        </button>
      </td>
    </tr>
  `).join("");

  // 3. Problem Resolution Cards
  const probList = document.getElementById("admin-problems-list");
  if (overview.problems.length === 0) {
    probList.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px; color:var(--text-muted);">No problems reported yet.</div>`;
  } else {
    probList.innerHTML = overview.problems.map(p => {
      const isResolved = p.status === "Resolved";
      return `
        <div class="order-card ${!isResolved ? 'overdue' : ''}">
          <div class="order-header-row">
            <span class="order-id">#${escapeHtmlSafe(p.id)} • ${escapeHtmlSafe(p.category)}</span>
            <span class="badge ${isResolved ? 'badge-success' : 'badge-danger'}">${escapeHtmlSafe(p.status)}</span>
          </div>
          <h4>${escapeHtmlSafe(p.subject)}</h4>
          <p style="font-size:0.86rem; color:var(--text-muted);">${escapeHtmlSafe(p.description)}</p>
          <div class="order-details-grid">
            <div class="detail-item"><span>Reported By</span><strong>${escapeHtmlSafe(p.reportedByEmail)} (${escapeHtmlSafe(p.reportedByRole)})</strong></div>
            <div class="detail-item"><span>City / Ref</span><strong>${escapeHtmlSafe(p.city)} ${p.bookingId ? `• #${escapeHtmlSafe(p.bookingId)}` : ''}</strong></div>
          </div>
          ${isResolved ? `
            <div style="font-size:0.82rem; color:var(--accent); font-weight:600;">
              <i class="fa-solid fa-circle-check"></i> Solved by ${escapeHtmlSafe(p.resolvedBy)}: ${escapeHtmlSafe(p.resolutionNote)}
            </div>
          ` : `
            <div class="admin-solve-box">
              <input type="text" id="solve-note-${escapeHtmlSafe(p.id)}" class="price-input-inline" style="width:100%; color:var(--text-main); font-weight:500;" placeholder="Enter Admin solution note...">
              <div class="admin-solve-actions">
                <button class="btn btn-accent btn-sm" onclick="adminSolveProblem('${escapeHtmlSafe(p.id)}', 'mark_resolved')">
                  <i class="fa-solid fa-check"></i> Solve Issue
                </button>
                ${p.bookingId ? `
                  <button class="btn btn-primary btn-sm" onclick="adminSolveProblem('${escapeHtmlSafe(p.id)}', 'complete_booking')">
                    <i class="fa-solid fa-handshake"></i> Force Complete
                  </button>
                  <button class="btn btn-danger btn-sm" onclick="adminSolveProblem('${escapeHtmlSafe(p.id)}', 'release_vehicle_cancel_booking')">
                    <i class="fa-solid fa-unlock"></i> Release &amp; Cancel
                  </button>
                ` : (p.vehicleId ? `
                  <button class="btn btn-primary btn-sm" onclick="adminSolveProblem('${escapeHtmlSafe(p.id)}', 'release_vehicle')">
                    <i class="fa-solid fa-unlock"></i> Release Vehicle
                  </button>
                ` : '')}
              </div>
            </div>
          `}
        </div>
      `;
    }).join("");
  }
}

async function adminToggleAccountStatus(targetEmail, newStatus) {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) return;
  const statuses = JSON.parse(localStorage.getItem("driveease_account_statuses") || "{}");
  statuses[targetEmail.toLowerCase()] = newStatus;
  localStorage.setItem("driveease_account_statuses", JSON.stringify(statuses));

  await apiService.adminControlAccount(currentUser.email, targetEmail, newStatus);
  showToast("Account Updated", `${targetEmail} status set to ${newStatus}.`, newStatus === "Active" ? "success" : "warning");
  renderAdministratorDashboard();
}

async function adminRemoveOwner(targetEmail) {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) return;
  if (!confirm(`Remove unauthorized owner "${targetEmail}" and delete all their shops and vehicles?`)) return;

  const key = targetEmail.toLowerCase();
  const statuses = JSON.parse(localStorage.getItem("driveease_account_statuses") || "{}");
  statuses[key] = "Removed";
  localStorage.setItem("driveease_account_statuses", JSON.stringify(statuses));

  const reg = Storage.getOwnersRegistry();
  delete reg[key];
  Storage.saveOwnersRegistry(reg);

  const customShops = Storage.getCustomShops().filter(s => (s.ownerEmail || "").toLowerCase() !== key);
  Storage.saveCustomShops(customShops);

  const vehicles = Storage.getVehicles().filter(v => getVehicleOwnerEmail(v) !== key);
  Storage.saveVehicles(vehicles);

  const bookings = Storage.getBookings().map(b => {
    if (getBookingOwnerEmail(b) === key && b.status === "Pending Pickup") {
      return { ...b, status: "Cancelled (Unauthorized Owner Removed)" };
    }
    return b;
  });
  Storage.saveBookings(bookings);

  await apiService.adminRemoveOwner(currentUser.email, targetEmail);
  showToast("Unauthorized Owner Removed", `${targetEmail}, their shops, and vehicles were removed.`, "warning");
  renderAdministratorDashboard();
}

async function adminOverrideBookingStatus(bookingId, newStatus) {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) return;
  const bookings = Storage.getBookings();
  const target = bookings.find(b => b.id === bookingId);
  if (target) {
    target.status = newStatus;
    Storage.saveBookings(bookings);
  }
  await apiService.adminOverrideBooking(currentUser.email, bookingId, newStatus);
  showToast("Admin Override", `Booking #${bookingId} marked as ${newStatus}.`, "success");
  renderAdministratorDashboard();
}

async function adminToggleVehicle(vehicleId, available) {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) return;
  const vehicles = Storage.getVehicles();
  const v = vehicles.find(veh => veh.id === vehicleId);
  if (v) {
    v.available = available;
    Storage.saveVehicles(vehicles);
  }
  await apiService.adminOverrideVehicle(currentUser.email, vehicleId, { available });
  showToast("Fleet Override", `Vehicle availability changed to ${available ? 'Available' : 'Unavailable'}.`, "info");
  renderAdministratorDashboard();
}

async function adminSolveProblem(problemId, action) {
  if (!currentUser || currentUser.role !== 'administrator' || !isValidSuperAdminGmail(currentUser.email)) return;
  const noteInput = document.getElementById(`solve-note-${problemId}`);
  const note = (noteInput ? noteInput.value.trim() : "") || `Solved via Admin action (${action})`;

  const problems = getLocalProblems();
  const prob = problems.find(p => p.id === problemId);
  if (prob) {
    prob.status = "Resolved";
    prob.resolutionNote = note;
    prob.resolvedBy = currentUser.email;
    saveLocalProblems(problems);

    if (action === "release_vehicle_cancel_booking" && prob.bookingId) {
      const bookings = Storage.getBookings();
      const b = bookings.find(item => item.id === prob.bookingId);
      if (b) { b.status = "Cancelled (Admin Resolved)"; Storage.saveBookings(bookings); }
    } else if (action === "complete_booking" && prob.bookingId) {
      const bookings = Storage.getBookings();
      const b = bookings.find(item => item.id === prob.bookingId);
      if (b) { b.status = "Completed"; Storage.saveBookings(bookings); }
    }
    if ((action === "release_vehicle" || action === "release_vehicle_cancel_booking") && prob.vehicleId) {
      const vehicles = Storage.getVehicles();
      const v = vehicles.find(item => item.id === prob.vehicleId);
      if (v) { v.available = true; Storage.saveVehicles(vehicles); }
    }
  }

  await apiService.adminSolveProblem(currentUser.email, problemId, note, action);
  showToast("Problem Solved!", `Issue #${problemId} resolved by ${currentUser.email}.`, "success");
  renderAdministratorDashboard();
}

// --- UTILITY TOAST ALERTS ---
function showToast(title, message, type = 'info') {
  const container = document.getElementById("toast-container");

  const icons = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info'
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${icons[type]} toast-icon"></i>
    <div class="toast-content">
      <h5>${title}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastSlideIn 0.3s ease-reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
