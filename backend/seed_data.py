"""
DriveEase - Seed Data for Python Full-Stack Backend
Contains 15 multi-city rental hubs, 26 Indian local vehicles (with strict ownerEmail assignment), and default users.
"""

CITY_DEFAULT_OWNERS = {
    "Goa": "owner.goa@rentals.com",
    "Delhi": "owner.delhi@rentals.com",
    "Mumbai": "owner.mumbai@rentals.com",
    "Pondicherry": "owner.pondicherry@rentals.com",
    "Bengaluru": "owner.bengaluru@rentals.com",
}

SHOPS_SEED = [
    # Goa
    {"id": "shop-goa-1", "city": "Goa", "name": "Baga Beach Rental Hub", "address": "Tito's Lane, Baga, Goa", "lat": 15.5553, "lng": 73.7517, "phone": "+91 98221 11223"},
    {"id": "shop-goa-2", "city": "Goa", "name": "Panjim Central Mobility", "address": "Near MG Road, Panjim, Goa", "lat": 15.4989, "lng": 73.8278, "phone": "+91 98221 44556"},
    {"id": "shop-goa-3", "city": "Goa", "name": "Calangute Scooters & Cars", "address": "Main Beach Road, Calangute, Goa", "lat": 15.5438, "lng": 73.7554, "phone": "+91 98221 77889"},
    # Delhi
    {"id": "shop-delhi-1", "city": "Delhi", "name": "Connaught Place Wheels", "address": "Block B, Inner Circle, CP, New Delhi", "lat": 28.6315, "lng": 77.2167, "phone": "+91 98110 12345"},
    {"id": "shop-delhi-2", "city": "Delhi", "name": "Karol Bagh Bike Hub", "address": "Gurudwara Road, Karol Bagh, New Delhi", "lat": 28.6514, "lng": 77.1907, "phone": "+91 98110 54321"},
    {"id": "shop-delhi-3", "city": "Delhi", "name": "Cyber City Motors", "address": "DLF Cyber City, Gurgaon / Delhi NCR", "lat": 28.4950, "lng": 77.0895, "phone": "+91 98110 99887"},
    # Mumbai
    {"id": "shop-mum-1", "city": "Mumbai", "name": "Bandra Car & Bike Zone", "address": "Hill Road, Bandra West, Mumbai", "lat": 19.0596, "lng": 72.8295, "phone": "+91 98200 33445"},
    {"id": "shop-mum-2", "city": "Mumbai", "name": "Marine Drive Mobility", "address": "Near Churchgate Station, Mumbai", "lat": 18.9438, "lng": 72.8233, "phone": "+91 98200 66778"},
    {"id": "shop-mum-3", "city": "Mumbai", "name": "Andheri Auto Rentals", "address": "SV Road, Andheri West, Mumbai", "lat": 19.1197, "lng": 72.8464, "phone": "+91 98200 99001"},
    # Pondicherry
    {"id": "shop-pon-1", "city": "Pondicherry", "name": "French Quarter Rides", "address": "White Town, Puducherry", "lat": 11.9338, "lng": 79.8335, "phone": "+91 94430 11223"},
    {"id": "shop-pon-2", "city": "Pondicherry", "name": "Rock Beach Bikes & Cars", "address": "Goubert Avenue, Puducherry", "lat": 11.9352, "lng": 79.8360, "phone": "+91 94430 44556"},
    {"id": "shop-pon-3", "city": "Pondicherry", "name": "Heritage Scooter Hub", "address": "Mission Street, Puducherry", "lat": 11.9400, "lng": 79.8280, "phone": "+91 94430 77889"},
    # Bengaluru
    {"id": "shop-blr-1", "city": "Bengaluru", "name": "Indiranagar Wheels", "address": "100 Feet Road, Indiranagar, Bengaluru", "lat": 12.9784, "lng": 77.6408, "phone": "+91 98450 12345"},
    {"id": "shop-blr-2", "city": "Bengaluru", "name": "Koramangala Mobility", "address": "80 Feet Road, 4th Block, Koramangala, Bengaluru", "lat": 12.9352, "lng": 77.6245, "phone": "+91 98450 67890"},
    {"id": "shop-blr-3", "city": "Bengaluru", "name": "Whitefield Auto Rental", "address": "ITPL Main Road, Whitefield, Bengaluru", "lat": 12.9698, "lng": 77.7499, "phone": "+91 98450 55443"},
]

VEHICLES_SEED = [
    # GOA
    {"id": "v-goa-1", "name": "Honda Activa 6G", "category": "2w", "subcategory": "Scooty", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-1", "shopName": "Baga Beach Rental Hub", "price": 350, "specs": "109cc | Automatic | 50 km/l Petrol", "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-goa-2", "name": "Royal Enfield Classic 350", "category": "2w", "subcategory": "Gear Bike", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-3", "shopName": "Calangute Scooters & Cars", "price": 850, "specs": "349cc | Manual | Coastal Cruiser", "image": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-goa-3", "name": "TVS Jupiter 125", "category": "2w", "subcategory": "Scooty", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-2", "shopName": "Panjim Central Mobility", "price": 350, "specs": "124cc | Automatic | Dual Helmet Boot", "image": "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-goa-4", "name": "Maruti Suzuki Swift VXi", "category": "4w", "subcategory": "4 Seater", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-1", "shopName": "Baga Beach Rental Hub", "price": 1200, "specs": "5 Seater | Manual | AC & Power Windows", "image": "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-goa-5", "name": "Maruti Suzuki WagonR 1.2", "category": "4w", "subcategory": "4 Seater", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-2", "shopName": "Panjim Central Mobility", "price": 1000, "specs": "5 Seater | Manual | Petrol + CNG Economy", "image": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-goa-6", "name": "Tata Tiago Revotron", "category": "4w", "subcategory": "4 Seater", "city": "Goa", "ownerEmail": "owner.goa@rentals.com", "shopId": "shop-goa-3", "shopName": "Calangute Scooters & Cars", "price": 1050, "specs": "5 Seater | Manual | 4-Star Safety", "image": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80", "available": True},
    # DELHI
    {"id": "v-del-1", "name": "Hero Splendor Plus", "category": "2w", "subcategory": "Gear Bike", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-2", "shopName": "Karol Bagh Bike Hub", "price": 280, "specs": "97cc | Manual | 65+ km/l Super Mileage", "image": "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-del-2", "name": "Suzuki Access 125", "category": "2w", "subcategory": "Scooty", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-1", "shopName": "Connaught Place Wheels", "price": 380, "specs": "124cc | Automatic | Front Disc & Mobile Charger", "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-del-3", "name": "Maruti Suzuki Alto K10", "category": "4w", "subcategory": "4 Seater", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-3", "shopName": "Cyber City Motors", "price": 800, "specs": "5 Seater | Manual | Easy Metro City Parking", "image": "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-del-4", "name": "Tata Punch Adventure", "category": "4w", "subcategory": "4 Seater", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-1", "shopName": "Connaught Place Wheels", "price": 1250, "specs": "5 Seater | Manual | High Ground Clearance", "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-del-5", "name": "Bajaj Pulsar 150 Neon", "category": "2w", "subcategory": "Gear Bike", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-2", "shopName": "Karol Bagh Bike Hub", "price": 450, "specs": "149cc | Manual | DTS-i Engine", "image": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-del-6", "name": "Maruti Suzuki Ertiga CNG", "category": "4w", "subcategory": "6/7 Seater", "city": "Delhi", "ownerEmail": "owner.delhi@rentals.com", "shopId": "shop-delhi-3", "shopName": "Cyber City Motors", "price": 1800, "specs": "7 Seater | Manual | Petrol + CNG Economy", "image": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80", "available": True},
    # MUMBAI
    {"id": "v-mum-1", "name": "TVS Ntorq 125 Race Edition", "category": "2w", "subcategory": "Scooty", "city": "Mumbai", "ownerEmail": "owner.mumbai@rentals.com", "shopId": "shop-mum-1", "shopName": "Bandra Car & Bike Zone", "price": 400, "specs": "124cc | Automatic | Bluetooth SmartXonnect", "image": "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-mum-2", "name": "Honda Shine 125", "category": "2w", "subcategory": "Gear Bike", "city": "Mumbai", "ownerEmail": "owner.mumbai@rentals.com", "shopId": "shop-mum-2", "shopName": "Marine Drive Mobility", "price": 350, "specs": "124cc | Manual | 5-Speed Smooth Commute", "image": "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-mum-3", "name": "Maruti Suzuki Dzire VXi", "category": "4w", "subcategory": "4 Seater", "city": "Mumbai", "ownerEmail": "owner.mumbai@rentals.com", "shopId": "shop-mum-3", "shopName": "Andheri Auto Rentals", "price": 1300, "specs": "5 Seater | Manual | Large Trunk & Rear AC", "image": "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-mum-4", "name": "Hyundai Grand i10 Nios", "category": "4w", "subcategory": "4 Seater", "city": "Mumbai", "ownerEmail": "owner.mumbai@rentals.com", "shopId": "shop-mum-1", "shopName": "Bandra Car & Bike Zone", "price": 1100, "specs": "5 Seater | Manual | Touchscreen Infotainment", "image": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-mum-5", "name": "Bajaj Platina 110 ComforTec", "category": "2w", "subcategory": "Gear Bike", "city": "Mumbai", "ownerEmail": "owner.mumbai@rentals.com", "shopId": "shop-mum-2", "shopName": "Marine Drive Mobility", "price": 260, "specs": "115cc | Manual | 70+ km/l Daily Commuter", "image": "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80", "available": True},
    # PONDICHERRY
    {"id": "v-pon-1", "name": "Honda Activa 125 Disc", "category": "2w", "subcategory": "Scooty", "city": "Pondicherry", "ownerEmail": "owner.pondicherry@rentals.com", "shopId": "shop-pon-1", "shopName": "French Quarter Rides", "price": 350, "specs": "124cc | Automatic | Quiet ACG Starter", "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-pon-2", "name": "Bajaj Avenger Street 160", "category": "2w", "subcategory": "Gear Bike", "city": "Pondicherry", "ownerEmail": "owner.pondicherry@rentals.com", "shopId": "shop-pon-2", "shopName": "Rock Beach Bikes & Cars", "price": 550, "specs": "160cc | Manual | Relaxed Beach Cruiser", "image": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-pon-3", "name": "Renault Triber RXZ", "category": "4w", "subcategory": "6/7 Seater", "city": "Pondicherry", "ownerEmail": "owner.pondicherry@rentals.com", "shopId": "shop-pon-3", "shopName": "Heritage Scooter Hub", "price": 1200, "specs": "7 Seater Modular | Manual | Family Vacation MPV", "image": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-pon-4", "name": "TVS Raider 125", "category": "2w", "subcategory": "Gear Bike", "city": "Pondicherry", "ownerEmail": "owner.pondicherry@rentals.com", "shopId": "shop-pon-1", "shopName": "French Quarter Rides", "price": 420, "specs": "124.8cc | Manual | Digital Color Dash", "image": "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80", "available": True},
    # BENGALURU
    {"id": "v-blr-1", "name": "Ather 450X Gen 3 (Electric)", "category": "2w", "subcategory": "Scooty", "city": "Bengaluru", "ownerEmail": "owner.bengaluru@rentals.com", "shopId": "shop-blr-1", "shopName": "Indiranagar Wheels", "price": 450, "specs": "105 km Range | Electric Automatic | Smart Dash", "image": "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-blr-2", "name": "TVS Apache RTR 160 4V", "category": "2w", "subcategory": "Gear Bike", "city": "Bengaluru", "ownerEmail": "owner.bengaluru@rentals.com", "shopId": "shop-blr-2", "shopName": "Koramangala Mobility", "price": 500, "specs": "159.7cc | Manual | Race Tuned FI", "image": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-blr-3", "name": "Mahindra Bolero Neo N10", "category": "4w", "subcategory": "6/7 Seater", "city": "Bengaluru", "ownerEmail": "owner.bengaluru@rentals.com", "shopId": "shop-blr-3", "shopName": "Whitefield Auto Rental", "price": 1600, "specs": "7 Seater | Manual | Rugged mHawk Diesel", "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-blr-4", "name": "Tata Nexon XM", "category": "4w", "subcategory": "4 Seater", "city": "Bengaluru", "ownerEmail": "owner.bengaluru@rentals.com", "shopId": "shop-blr-2", "shopName": "Koramangala Mobility", "price": 1400, "specs": "5 Seater | Manual | 5-Star Safety Turbo", "image": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80", "available": True},
    {"id": "v-blr-5", "name": "Hero HF Deluxe", "category": "2w", "subcategory": "Gear Bike", "city": "Bengaluru", "ownerEmail": "owner.bengaluru@rentals.com", "shopId": "shop-blr-1", "shopName": "Indiranagar Wheels", "price": 270, "specs": "97.2cc | Manual | i3S Fuel Saving Tech", "image": "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=80", "available": True},
]

USERS_SEED = [
    {"email": "demo.renter@gmail.com", "password_hash": "userpass123", "full_name": "Demo Customer", "phone": "+91 98765 43210", "role": "user", "city": "Goa"},
    {"email": "owner.goa@rentals.com", "password_hash": "ownerpass123", "full_name": "Goa Fleet Manager", "phone": "+91 98221 00000", "role": "owner", "city": "Goa"},
    {"email": "owner.delhi@rentals.com", "password_hash": "ownerpass123", "full_name": "Delhi Fleet Manager", "phone": "+91 98110 00000", "role": "owner", "city": "Delhi"},
    {"email": "owner.mumbai@rentals.com", "password_hash": "ownerpass123", "full_name": "Mumbai Fleet Manager", "phone": "+91 98200 00000", "role": "owner", "city": "Mumbai"},
    {"email": "owner.pondicherry@rentals.com", "password_hash": "ownerpass123", "full_name": "Pondicherry Fleet Manager", "phone": "+91 94430 00000", "role": "owner", "city": "Pondicherry"},
    {"email": "owner.bengaluru@rentals.com", "password_hash": "ownerpass123", "full_name": "Bengaluru Fleet Manager", "phone": "+91 98450 00000", "role": "owner", "city": "Bengaluru"},
]

PROBLEMS_SEED = [
    {
        "id": "PROB-1001",
        "reportedByEmail": "demo.renter@gmail.com",
        "reportedByRole": "user",
        "targetOwnerEmail": "owner.goa@rentals.com",
        "city": "Goa",
        "category": "Vehicle & Hub Sync",
        "subject": "Pickup hub phone busy at Baga Beach Rental Hub",
        "description": "Customer waited at Baga Beach Rental Hub pickup counter; alternate shop phone confirmation needed.",
        "bookingId": "",
        "vehicleId": "v-goa-1",
        "status": "Open",
        "resolutionNote": "",
        "resolvedBy": "",
        "createdAt": "2026-12-05T10:30:00+00:00",
    },
    {
        "id": "PROB-1002",
        "reportedByEmail": "owner.bengaluru@rentals.com",
        "reportedByRole": "owner",
        "targetCustomerEmail": "demo.renter@gmail.com",
        "city": "Bengaluru",
        "category": "DL / KYC Verification",
        "subject": "Customer DL format clarification request",
        "description": "Customer presented DigiLocker DL QR code; requesting Admin verification approval to proceed.",
        "bookingId": "",
        "vehicleId": "v-blr-1",
        "status": "Open",
        "resolutionNote": "",
        "resolvedBy": "",
        "createdAt": "2026-12-05T11:15:00+00:00",
    },
]
