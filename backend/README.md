# DriveEase Vehicle Rental - Python Full-Stack Backend

Full-stack vehicle rental platform built with **HTML, CSS, JS (Frontend)** and **Python FastAPI + Uvicorn (Backend)** supporting **PostgreSQL (`postgres`)**, MySQL, MongoDB, and local Python persistent storage.

---

## 🚀 Running the Full-Stack Python Server

From the `rental two` root folder:
```bash
python main.py
```
Or using Uvicorn directly:
```bash
uvicorn backend.main:app --host 0.0.0.0 --port 5000
```

Then open in your browser:
- Web App: `http://localhost:5000/index.html`
- API Health: `http://localhost:5000/api/health`
- Interactive Python API Docs (Swagger): `http://localhost:5000/docs`

---

## 🗄️ Database Setup (PostgreSQL Default)

1. Ensure PostgreSQL is running on `localhost:5432`.
2. Create and seed the database:
   ```bash
   psql -U postgres -d rent_db -f backend/schema_postgres.sql
   ```
3. Configure `backend/.env`:
   ```ini
   DB_TYPE=postgres
   PG_HOST=localhost
   PG_PORT=5432
   PG_USER=postgres
   PG_PASSWORD=postgres
   PG_DATABASE=rent_db
   ```

If no PostgreSQL daemon is currently running, the Python backend automatically uses `backend/data_store.json` seeded from `backend/seed_data.py` so every booking and fleet edit persists seamlessly.

---

## 🔌 Python REST API Endpoints

- `GET /api/health` - Check Python FastAPI & database status.
- `GET /api/vehicles` - List vehicles with filters (`city`, `category`, `subcategory`, `max_price`, `search` with typo/case tolerance).
- `POST /api/vehicles` - Add a new vehicle to the fleet.
- `PUT /api/vehicles/{id}` - Update vehicle daily price or availability.
- `DELETE /api/vehicles/{id}` - Remove vehicle from fleet.
- `GET /api/shops` - List rental hubs per city.
- `GET /api/bookings` - List customer reservations.
- `POST /api/bookings` - Create reservation with 30-minute pickup window.
- `PUT /api/bookings/{id}/status` - Mark booking as Completed or Cancelled.
- `GET /api/stats` - Owner analytics (fleet, revenue, active orders).
