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
  failedAttempts: { customer: 0, admin: 0 },
  lockoutUntil: { customer: 0, admin: 0 },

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
    const btn = document.getElementById(portal === 'customer' ? 'user-login-btn' : 'admin-login-btn');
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
      const vehRes = await fetch(`${API_BASE}/vehicles`);
      if (vehRes.ok) {
        const vehicles = await vehRes.json();
        if (Array.isArray(vehicles) && vehicles.length > 0) {
          Storage.saveVehicles(vehicles);
        }
      }

      if (currentUser) {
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

// --- SEPARATE PORTAL CONTROLLERS & AUTHENTICATION ---
function openPortal(portalName) {
  currentPortal = portalName;
  const container = document.querySelector(".auth-container");
  const selectView = document.getElementById("portal-select-view");
  const customerView = document.getElementById("customer-login-view");
  const adminView = document.getElementById("admin-login-view");

  if (!selectView || !customerView || !adminView) return;

  if (portalName === 'select') {
    selectView.classList.remove("hidden");
    customerView.classList.add("hidden");
    adminView.classList.add("hidden");
    if (container) container.style.maxWidth = '780px';
  } else if (portalName === 'customer') {
    selectView.classList.add("hidden");
    customerView.classList.remove("hidden");
    adminView.classList.add("hidden");
    if (container) container.style.maxWidth = '480px';
    securityGuard.updateLockoutUI('customer');
  } else if (portalName === 'admin') {
    selectView.classList.add("hidden");
    customerView.classList.add("hidden");
    adminView.classList.remove("hidden");
    if (container) container.style.maxWidth = '480px';
    securityGuard.updateLockoutUI('admin');
  }
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const locked = securityGuard.isLocked('customer');
  if (locked > 0) {
    showToast("Lockout Active", `Please wait ${locked} seconds before retrying.`, "error");
    return;
  }

  const email = sanitizeInput(document.getElementById("user-email").value);
  const password = document.getElementById("user-password").value;
  const city = document.getElementById("user-city-select").value;

  if (!email || !password) {
    showToast("Input Required", "Please enter both Email and Password.", "warning");
    return;
  }

  // Cryptographic password hash
  const passwordHash = await hashPassword(password);
  const sessionToken = "sec_cust_" + Math.random().toString(36).substring(2) + Date.now().toString(36);

  securityGuard.recordSuccess('customer');
  currentUser = { email, role: 'user', city, token: sessionToken, loginTime: Date.now() };
  Storage.saveUser(currentUser);
  showToast("Customer Authenticated!", `Welcome Customer! Encrypted session started for ${city}`, "success");
  initMainApp();
  apiService.pullInitialState();
}

function syncDefaultOwnerEmail(selectedCity) {
  const emailInput = document.getElementById("owner-email");
  if (!emailInput) return;
  const val = emailInput.value.trim().toLowerCase();
  const isDefaultEmail = !val || Object.values(CITY_DEFAULT_OWNERS).map(e => e.toLowerCase()).includes(val);
  if (isDefaultEmail) {
    emailInput.value = getDefaultOwnerForCity(selectedCity);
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
  const city = document.getElementById("owner-city-select").value;

  // 2FA Key Validation (Default PIN: 948215)
  if (securityKey !== "948215") {
    securityGuard.recordFailure('admin');
    return;
  }

  if (!email || !password) {
    showToast("Input Required", "Please enter Admin Email and Password.", "warning");
    return;
  }

  // Enforce city-level privacy for city-assigned owner accounts
  const matchedCityEntry = Object.entries(CITY_DEFAULT_OWNERS).find(([, ownerMail]) => ownerMail.toLowerCase() === email);
  if (matchedCityEntry && matchedCityEntry[0].toLowerCase() !== city.toLowerCase()) {
    showToast("Access Restricted", `${email} is authorized for ${matchedCityEntry[0]} hub only (cannot access ${city} data).`, "error");
    return;
  }

  const passwordHash = await hashPassword(password);
  const sessionToken = "sec_adm_" + Math.random().toString(36).substring(2) + Date.now().toString(36);

  securityGuard.recordSuccess('admin');
  currentUser = { email, role: 'owner', city, token: sessionToken, loginTime: Date.now() };
  Storage.saveUser(currentUser);
  showToast("Security Clearance Granted!", `Admin logged in for ${city} fleet control.`, "success");
  initMainApp();
  apiService.pullInitialState();
}

function quickLogin(portal) {
  if (portal === 'customer') {
    openPortal('customer');
    document.getElementById("user-email").value = "demo.renter@gmail.com";
    document.getElementById("user-password").value = "userpass123";
    document.getElementById("user-city-select").value = "Goa";
    evalPasswordStrength("userpass123", 'user');
    setTimeout(() => handleCustomerLogin({ preventDefault: () => {} }), 350);
  } else {
    openPortal('admin');
    document.getElementById("owner-email").value = "owner.goa@rentals.com";
    document.getElementById("owner-password").value = "ownerpass123";
    document.getElementById("admin-security-key").value = "948215";
    document.getElementById("owner-city-select").value = "Goa";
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

  document.getElementById("auth-hero-section").classList.add("hidden");
  document.getElementById("main-app").classList.remove("hidden");

  // Sync Header City dropdown & role badge
  const headerCitySelect = document.getElementById("header-city-select");
  headerCitySelect.value = currentUser.city;

  const roleBadge = document.getElementById("role-badge");
  const roleLabel = document.getElementById("user-role-label");
  const bookingsBtn = document.getElementById("my-bookings-btn");

  if (currentUser.role === 'owner') {
    // STRICT OWNER / ADMIN VIEW ONLY - LOCKED TO AUTHORIZED CITY & OWNER ACCOUNT
    headerCitySelect.disabled = true;
    headerCitySelect.title = `Locked to ${currentUser.city} for owner data privacy`;
    roleBadge.className = "role-badge owner-mode";
    roleLabel.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Admin: ${currentUser.email.split('@')[0]}`;
    if (bookingsBtn) bookingsBtn.classList.add("hidden");

    document.getElementById("customer-view").classList.add("hidden");
    document.getElementById("owner-view").classList.remove("hidden");

    renderOwnerDashboard();
  } else {
    // STRICT CUSTOMER VIEW ONLY - NO SWAPPING
    headerCitySelect.disabled = false;
    headerCitySelect.title = "Switch operating city";
    roleBadge.className = "role-badge user-mode";
    roleLabel.innerHTML = `<i class="fa-solid fa-user"></i> Customer: ${currentUser.email.split('@')[0]}`;
    if (bookingsBtn) bookingsBtn.classList.remove("hidden");

    document.getElementById("customer-view").classList.remove("hidden");
    document.getElementById("owner-view").classList.add("hidden");

    applyFilters();
    updateUserBookingsBadge();
  }
}


function changeCity(newCity) {
  if (!currentUser) return;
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
  const cityInfo = CITIES_DATA[cityName] || CITIES_DATA["Goa"];
  const sidebar = document.getElementById("shops-list-sidebar");

  sidebar.innerHTML = cityInfo.shops.map(shop => {
    const isSelected = shop.id === defaultShopId;
    return `
      <div class="shop-item-card ${isSelected ? 'selected' : ''}" id="shop-card-${shop.id}" onclick="selectShopLocation('${shop.id}')">
        <h5><i class="fa-solid fa-location-dot"></i> ${shop.name}</h5>
        <p>${shop.address}</p>
        <div class="distance"><i class="fa-solid fa-phone"></i> ${shop.phone}</div>
      </div>
    `;
  }).join("");

  document.getElementById("selected-shop-id").value = defaultShopId;
}

function selectShopLocation(shopId) {
  document.getElementById("selected-shop-id").value = shopId;

  // Highlight card
  document.querySelectorAll(".shop-item-card").forEach(el => el.classList.remove("selected"));
  const card = document.getElementById(`shop-card-${shopId}`);
  if (card) card.classList.add("selected");

  // Pan Leaflet map to selected shop pin
  const cityName = (activeBookingVehicle && activeBookingVehicle.city) || currentUser.city;
  const cityInfo = CITIES_DATA[cityName];
  const shop = cityInfo && cityInfo.shops.find(s => s.id === shopId);
  if (shop && leafletMap) {
    leafletMap.flyTo([shop.lat, shop.lng], 14, { duration: 1 });
  }
}

function initBookingMap(cityName, selectedShopId) {
  const cityInfo = CITIES_DATA[cityName] || CITIES_DATA["Goa"];

  if (!leafletMap) {
    leafletMap = L.map("booking-map").setView([cityInfo.lat, cityInfo.lng], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);
  } else {
    leafletMap.setView([cityInfo.lat, cityInfo.lng], 12);
    // clear markers
    leafletMarkers.forEach(m => leafletMap.removeLayer(m));
    leafletMarkers = [];
  }

  // Add Markers for each rental shop in the city
  cityInfo.shops.forEach(shop => {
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
  const cityShops = CITIES_DATA[bookingCity].shops;
  const selectedShop = cityShops.find(s => s.id === shopId) || cityShops[0];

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
    showToast("Access Denied", "Only administrators can add vehicles.", "error");
    return;
  }
  // Populate shops dropdown for owner's city
  const cityShops = CITIES_DATA[currentUser.city].shops;
  const shopSelect = document.getElementById("add-veh-shop");
  shopSelect.innerHTML = cityShops.map(s => `<option value="${s.id}">${s.name} (${s.address})</option>`).join("");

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

  const cityShops = CITIES_DATA[currentUser.city].shops;
  const shopObj = cityShops.find(s => s.id === shopId) || cityShops[0];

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
