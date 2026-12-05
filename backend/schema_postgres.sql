-- =============================================================================
-- DriveEase Vehicle Rental Database Schema (PostgreSQL)
-- Dedicated PostgreSQL storage and management for DriveEase.
-- Features: Indian Local Vehicles Fleet, Multi-City Rental Hubs, Real-Time Bookings
-- =============================================================================

-- Create Database (Run separately if connecting to standard template)
-- CREATE DATABASE rent_db;
-- \c rent_db;

-- 1. SHOPS TABLE (Rental Hubs across Indian Cities)
CREATE TABLE IF NOT EXISTS shops (
    id VARCHAR(50) PRIMARY KEY,
    city VARCHAR(50) NOT NULL,
    name VARCHAR(150) NOT NULL,
    address VARCHAR(255) NOT NULL,
    lat NUMERIC(10, 6) NOT NULL,
    lng NUMERIC(10, 6) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS TABLE (Customers, Owners & Administrators)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) DEFAULT '',
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    city VARCHAR(50) NOT NULL DEFAULT 'Goa',
    account_status VARCHAR(20) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2B. ADMIN PROBLEMS & DISPUTE RESOLUTION TABLE
CREATE TABLE IF NOT EXISTS admin_problems (
    id VARCHAR(50) PRIMARY KEY,
    reported_by_email VARCHAR(120) NOT NULL,
    reported_by_role VARCHAR(20) NOT NULL,
    city VARCHAR(50) NOT NULL DEFAULT 'Goa',
    category VARCHAR(80) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    booking_id VARCHAR(50) DEFAULT '',
    vehicle_id VARCHAR(50) DEFAULT '',
    status VARCHAR(30) NOT NULL DEFAULT 'Open',
    resolution_note TEXT DEFAULT '',
    resolved_by VARCHAR(120) DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. VEHICLES TABLE (Indian Local Vehicles Fleet)
CREATE TABLE IF NOT EXISTS vehicles (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(10) NOT NULL,          -- '2w' or '4w'
    subcategory VARCHAR(50) NOT NULL,       -- 'Scooty', 'Gear Bike', '4 Seater', '6/7 Seater'
    city VARCHAR(50) NOT NULL,
    owner_email VARCHAR(120) NOT NULL DEFAULT 'owner.goa@rentals.com',
    shop_id VARCHAR(50) NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    shop_name VARCHAR(150) NOT NULL,
    price INT NOT NULL,                     -- Price per day in INR (₹)
    specs VARCHAR(255) NOT NULL,
    image TEXT NOT NULL,
    available BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_vehicles_city ON vehicles (city);
CREATE INDEX IF NOT EXISTS idx_vehicles_owner ON vehicles (owner_email);
CREATE INDEX IF NOT EXISTS idx_vehicles_category ON vehicles (category);

-- 4. BOOKINGS TABLE (Customer Reservations with 30-Min Arrival Window)
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    booking_code VARCHAR(50) NOT NULL UNIQUE,
    vehicle_id VARCHAR(50) NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    vehicle_name VARCHAR(150) NOT NULL,
    vehicle_category VARCHAR(10) NOT NULL,
    customer_email VARCHAR(120) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(30) NOT NULL,
    owner_email VARCHAR(120) NOT NULL DEFAULT 'owner.goa@rentals.com',
    city VARCHAR(50) NOT NULL,
    shop_id VARCHAR(50) NOT NULL,
    shop_name VARCHAR(150) NOT NULL,
    price_per_day INT NOT NULL,
    days INT NOT NULL DEFAULT 1,
    total_price INT NOT NULL,
    booking_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expiry_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Pending Pickup',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings (customer_email);
CREATE INDEX IF NOT EXISTS idx_bookings_owner ON bookings (owner_email);
CREATE INDEX IF NOT EXISTS idx_bookings_city ON bookings (city);

-- =============================================================================
-- SEED DATA: 15 RENTAL SHOPS ACROSS 5 CITIES
-- =============================================================================
INSERT INTO shops (id, city, name, address, lat, lng, phone) VALUES
-- Goa
('shop-goa-1', 'Goa', 'Baga Beach Rental Hub', 'Tito''s Lane, Baga, Goa', 15.555300, 73.751700, '+91 98221 11223'),
('shop-goa-2', 'Goa', 'Panjim Central Mobility', 'Near MG Road, Panjim, Goa', 15.498900, 73.827800, '+91 98221 44556'),
('shop-goa-3', 'Goa', 'Calangute Scooters & Cars', 'Main Beach Road, Calangute, Goa', 15.543800, 73.755400, '+91 98221 77889'),
-- Delhi
('shop-delhi-1', 'Delhi', 'Connaught Place Wheels', 'Block B, Inner Circle, CP, New Delhi', 28.631500, 77.216700, '+91 98110 12345'),
('shop-delhi-2', 'Delhi', 'Karol Bagh Bike Hub', 'Gurudwara Road, Karol Bagh, New Delhi', 28.651400, 77.190700, '+91 98110 54321'),
('shop-delhi-3', 'Delhi', 'Cyber City Motors', 'DLF Cyber City, Gurgaon / Delhi NCR', 28.495000, 77.089500, '+91 98110 99887'),
-- Mumbai
('shop-mum-1', 'Mumbai', 'Bandra Car & Bike Zone', 'Hill Road, Bandra West, Mumbai', 19.059600, 72.829500, '+91 98200 33445'),
('shop-mum-2', 'Mumbai', 'Marine Drive Mobility', 'Near Churchgate Station, Mumbai', 18.943800, 72.823300, '+91 98200 66778'),
('shop-mum-3', 'Mumbai', 'Andheri Auto Rentals', 'SV Road, Andheri West, Mumbai', 19.119700, 72.846400, '+91 98200 99001'),
-- Pondicherry
('shop-pon-1', 'Pondicherry', 'French Quarter Rides', 'White Town, Puducherry', 11.933800, 79.833500, '+91 94430 11223'),
('shop-pon-2', 'Pondicherry', 'Rock Beach Bikes & Cars', 'Goubert Avenue, Puducherry', 11.935200, 79.836000, '+91 94430 44556'),
('shop-pon-3', 'Pondicherry', 'Heritage Scooter Hub', 'Mission Street, Puducherry', 11.940000, 79.828000, '+91 94430 77889'),
-- Bengaluru
('shop-blr-1', 'Bengaluru', 'Indiranagar Wheels', '100 Feet Road, Indiranagar, Bengaluru', 12.978400, 77.640800, '+91 98450 12345'),
('shop-blr-2', 'Bengaluru', 'Koramangala Mobility', '80 Feet Road, 4th Block, Koramangala, Bengaluru', 12.935200, 77.624500, '+91 98450 67890'),
('shop-blr-3', 'Bengaluru', 'Whitefield Auto Rental', 'ITPL Main Road, Whitefield, Bengaluru', 12.969800, 77.749900, '+91 98450 55443')
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- SEED DATA: AUTHENTIC INDIAN LOCAL VEHICLES FLEET (26 VEHICLES)
-- =============================================================================
INSERT INTO vehicles (id, name, category, subcategory, city, shop_id, shop_name, price, specs, image, available) VALUES
-- GOA
('v-goa-1', 'Honda Activa 6G', '2w', 'Scooty', 'Goa', 'shop-goa-1', 'Baga Beach Rental Hub', 350, '109cc | Automatic | 50 km/l Petrol', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80', TRUE),
('v-goa-2', 'Royal Enfield Classic 350', '2w', 'Gear Bike', 'Goa', 'shop-goa-3', 'Calangute Scooters & Cars', 850, '349cc | Manual | Coastal Cruiser', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80', TRUE),
('v-goa-3', 'TVS Jupiter 125', '2w', 'Scooty', 'Goa', 'shop-goa-2', 'Panjim Central Mobility', 350, '124cc | Automatic | Dual Helmet Boot', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80', TRUE),
('v-goa-4', 'Maruti Suzuki Swift VXi', '4w', '4 Seater', 'Goa', 'shop-goa-1', 'Baga Beach Rental Hub', 1200, '5 Seater | Manual | AC & Power Windows', 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80', TRUE),
('v-goa-5', 'Maruti Suzuki WagonR 1.2', '4w', '4 Seater', 'Goa', 'shop-goa-2', 'Panjim Central Mobility', 1000, '5 Seater | Manual | Petrol + CNG Economy', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80', TRUE),
('v-goa-6', 'Tata Tiago Revotron', '4w', '4 Seater', 'Goa', 'shop-goa-3', 'Calangute Scooters & Cars', 1050, '5 Seater | Manual | 4-Star Safety', 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80', TRUE),

-- DELHI
('v-del-1', 'Hero Splendor Plus', '2w', 'Gear Bike', 'Delhi', 'shop-delhi-2', 'Karol Bagh Bike Hub', 280, '97cc | Manual | 65+ km/l Super Mileage', 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80', TRUE),
('v-del-2', 'Suzuki Access 125', '2w', 'Scooty', 'Delhi', 'shop-delhi-1', 'Connaught Place Wheels', 380, '124cc | Automatic | Front Disc & Mobile Charger', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80', TRUE),
('v-del-3', 'Maruti Suzuki Alto K10', '4w', '4 Seater', 'Delhi', 'shop-delhi-3', 'Cyber City Motors', 800, '5 Seater | Manual | Easy Metro City Parking', 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80', TRUE),
('v-del-4', 'Tata Punch Adventure', '4w', '4 Seater', 'Delhi', 'shop-delhi-1', 'Connaught Place Wheels', 1250, '5 Seater | Manual | High Ground Clearance', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80', TRUE),
('v-del-5', 'Bajaj Pulsar 150 Neon', '2w', 'Gear Bike', 'Delhi', 'shop-delhi-2', 'Karol Bagh Bike Hub', 450, '149cc | Manual | DTS-i Engine', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80', TRUE),
('v-del-6', 'Maruti Suzuki Ertiga CNG', '4w', '6/7 Seater', 'Delhi', 'shop-delhi-3', 'Cyber City Motors', 1800, '7 Seater | Manual | Petrol + CNG Economy', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80', TRUE),

-- MUMBAI
('v-mum-1', 'TVS Ntorq 125 Race Edition', '2w', 'Scooty', 'Mumbai', 'shop-mum-1', 'Bandra Car & Bike Zone', 400, '124cc | Automatic | Bluetooth SmartXonnect', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80', TRUE),
('v-mum-2', 'Honda Shine 125', '2w', 'Gear Bike', 'Mumbai', 'shop-mum-2', 'Marine Drive Mobility', 350, '124cc | Manual | 5-Speed Smooth Commute', 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80', TRUE),
('v-mum-3', 'Maruti Suzuki Dzire VXi', '4w', '4 Seater', 'Mumbai', 'shop-mum-3', 'Andheri Auto Rentals', 1300, '5 Seater | Manual | Large Trunk & Rear AC', 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80', TRUE),
('v-mum-4', 'Hyundai Grand i10 Nios', '4w', '4 Seater', 'Mumbai', 'shop-mum-1', 'Bandra Car & Bike Zone', 1100, '5 Seater | Manual | Touchscreen Infotainment', 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80', TRUE),
('v-mum-5', 'Bajaj Platina 110 ComforTec', '2w', 'Gear Bike', 'Mumbai', 'shop-mum-2', 'Marine Drive Mobility', 260, '115cc | Manual | 70+ km/l Daily Commuter', 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80', TRUE),

-- PONDICHERRY
('v-pon-1', 'Honda Activa 125 Disc', '2w', 'Scooty', 'Pondicherry', 'shop-pon-1', 'French Quarter Rides', 350, '124cc | Automatic | Quiet ACG Starter', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80', TRUE),
('v-pon-2', 'Bajaj Avenger Street 160', '2w', 'Gear Bike', 'Pondicherry', 'shop-pon-2', 'Rock Beach Bikes & Cars', 550, '160cc | Manual | Relaxed Beach Cruiser', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80', TRUE),
('v-pon-3', 'Renault Triber RXZ', '4w', '6/7 Seater', 'Pondicherry', 'shop-pon-3', 'Heritage Scooter Hub', 1200, '7 Seater Modular | Manual | Family Vacation MPV', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80', TRUE),
('v-pon-4', 'TVS Raider 125', '2w', 'Gear Bike', 'Pondicherry', 'shop-pon-1', 'French Quarter Rides', 420, '124.8cc | Manual | Digital Color Dash', 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80', TRUE),

-- BENGALURU
('v-blr-1', 'Ather 450X Gen 3 (Electric)', '2w', 'Scooty', 'Bengaluru', 'shop-blr-1', 'Indiranagar Wheels', 450, '105 km Range | Electric Automatic | Smart Dash', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80', TRUE),
('v-blr-2', 'TVS Apache RTR 160 4V', '2w', 'Gear Bike', 'Bengaluru', 'shop-blr-2', 'Koramangala Mobility', 500, '159.7cc | Manual | Race Tuned FI', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80', TRUE),
('v-blr-3', 'Mahindra Bolero Neo N10', '4w', '6/7 Seater', 'Bengaluru', 'shop-blr-3', 'Whitefield Auto Rental', 1600, '7 Seater | Manual | Rugged mHawk Diesel', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80', TRUE),
('v-blr-4', 'Tata Nexon XM', '4w', '4 Seater', 'Bengaluru', 'shop-blr-2', 'Koramangala Mobility', 1400, '5 Seater | Manual | 5-Star Safety Turbo', 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80', TRUE),
('v-blr-5', 'Hero HF Deluxe', '2w', 'Gear Bike', 'Bengaluru', 'shop-blr-1', 'Indiranagar Wheels', 270, '97.2cc | Manual | i3S Fuel Saving Tech', 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80', TRUE)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- SEED DATA: DEFAULT USERS
-- =============================================================================
INSERT INTO users (email, password_hash, full_name, phone, role, city) VALUES
('demo.renter@gmail.com', 'userpass123', 'Demo Customer', '+91 98765 43210', 'user', 'Goa'),
('owner.goa@rentals.com', 'ownerpass123', 'Goa Fleet Manager', '+91 98221 00000', 'owner', 'Goa'),
('owner.delhi@rentals.com', 'ownerpass123', 'Delhi Fleet Manager', '+91 98110 00000', 'owner', 'Delhi'),
('owner.mumbai@rentals.com', 'ownerpass123', 'Mumbai Fleet Manager', '+91 98200 00000', 'owner', 'Mumbai'),
('owner.pondicherry@rentals.com', 'ownerpass123', 'Pondicherry Fleet Manager', '+91 94430 00000', 'owner', 'Pondicherry'),
('owner.bengaluru@rentals.com', 'ownerpass123', 'Bengaluru Fleet Manager', '+91 98450 00000', 'owner', 'Bengaluru')
ON CONFLICT (email) DO NOTHING;
