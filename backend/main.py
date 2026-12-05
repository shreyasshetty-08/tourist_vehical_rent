"""
DriveEase - Python FastAPI Full-Stack Backend Server
Serves HTML/CSS/JS Frontend + REST API with PostgreSQL, Typo-Tolerant Search & Owner Privacy Isolation
"""

import os
from typing import Optional
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from .database import db_manager

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(os.getenv("PORT", 5000))

app = FastAPI(
    title="DriveEase Python Full-Stack Rental API",
    version="3.1.0",
    description="HTML, CSS, JS Frontend + Python FastAPI Backend with PostgreSQL & Owner Data Privacy",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return db_manager.get_status()


@app.get("/api/shops")
def list_shops(city: Optional[str] = Query(default=None)):
    return db_manager.get_shops(city=city)


@app.get("/api/vehicles")
def list_vehicles(
    city: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    subcategory: Optional[str] = Query(default=None),
    max_price: Optional[int] = Query(default=None),
    search: Optional[str] = Query(default=None),
    ownerEmail: Optional[str] = Query(default=None),
):
    return db_manager.get_vehicles(
        city=city,
        category=category,
        subcategory=subcategory,
        max_price=max_price,
        search=search,
        owner_email=ownerEmail,
    )


@app.post("/api/vehicles", status_code=201)
async def create_vehicle(request: Request):
    payload = await request.json()
    vehicle = db_manager.add_vehicle(payload)
    return {"success": True, "vehicle": vehicle}


@app.put("/api/vehicles/{vehicle_id}")
async def update_vehicle(vehicle_id: str, request: Request):
    payload = await request.json()
    try:
        vehicle = db_manager.update_vehicle(
            vehicle_id,
            price=payload.get("price"),
            available=payload.get("available"),
            owner_email=payload.get("ownerEmail"),
        )
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))
    return {"success": True, "vehicle": vehicle}


@app.delete("/api/vehicles/{vehicle_id}")
def delete_vehicle(vehicle_id: str, ownerEmail: Optional[str] = Query(default=None)):
    try:
        db_manager.delete_vehicle(vehicle_id, owner_email=ownerEmail)
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))
    return {"success": True, "deleted": vehicle_id}


@app.get("/api/bookings")
def list_bookings(
    userEmail: Optional[str] = Query(default=None),
    city: Optional[str] = Query(default=None),
    ownerEmail: Optional[str] = Query(default=None),
):
    # Prevent unauthenticated / unscoped dump of all users' private booking records
    if not userEmail and not ownerEmail:
        return []
    return db_manager.get_bookings(user_email=userEmail, city=city, owner_email=ownerEmail)


@app.post("/api/bookings", status_code=201)
async def create_booking(request: Request):
    payload = await request.json()
    booking = db_manager.create_booking(payload)
    return {"success": True, "booking": booking}


@app.put("/api/bookings/{booking_id}/status")
async def update_booking_status(booking_id: str, request: Request):
    payload = await request.json()
    status = payload.get("status", "Pending Pickup")
    try:
        booking = db_manager.update_booking_status(
            booking_id,
            status,
            owner_email=payload.get("ownerEmail"),
        )
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))
    return {"success": True, "booking": booking}


@app.get("/api/stats")
def get_stats(
    city: str = Query(default="Goa"),
    ownerEmail: Optional[str] = Query(default=None),
):
    return db_manager.get_stats(city=city, owner_email=ownerEmail)


@app.get("/api/account-status")
def account_status(email: str = Query(...)):
    return {"email": email.strip().lower(), "status": db_manager.get_account_status(email)}


@app.post("/api/auth/send-otp")
async def send_otp(request: Request):
    payload = await request.json()
    try:
        return db_manager.send_customer_otp(payload.get("email", ""))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/auth/verify-otp")
async def verify_otp(request: Request):
    payload = await request.json()
    try:
        return db_manager.verify_customer_otp(payload.get("email", ""), payload.get("otp", ""))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/owners/register-shop")
async def register_owner_shop(request: Request):
    payload = await request.json()
    try:
        res = db_manager.register_owner_shop(payload)
        return {"success": True, **res}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/problems", status_code=201)
async def report_problem(request: Request):
    payload = await request.json()
    prob = db_manager.create_problem(payload)
    return {"success": True, "problem": prob}


@app.get("/api/admin/overview")
def admin_overview(adminEmail: str = Query(...)):
    try:
        return db_manager.get_admin_overview(adminEmail)
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/admin/control-account")
async def admin_control_account(request: Request):
    payload = await request.json()
    try:
        res = db_manager.control_account(
            payload.get("adminEmail", ""),
            payload.get("targetEmail", ""),
            payload.get("status", "Active"),
        )
        return {"success": True, "account": res}
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.post("/api/admin/solve-problem")
async def admin_solve_problem(request: Request):
    payload = await request.json()
    try:
        prob = db_manager.solve_problem(
            payload.get("adminEmail", ""),
            payload.get("problemId", ""),
            payload.get("resolutionNote", ""),
            payload.get("action", "mark_resolved"),
        )
        return {"success": True, "problem": prob}
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/admin/override-booking")
async def admin_override_booking(request: Request):
    payload = await request.json()
    try:
        booking = db_manager.admin_override_booking(
            payload.get("adminEmail", ""),
            payload.get("bookingId", ""),
            payload.get("status", "Completed"),
        )
        return {"success": True, "booking": booking}
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/admin/override-vehicle")
async def admin_override_vehicle(request: Request):
    payload = await request.json()
    try:
        vehicle = db_manager.admin_override_vehicle(
            payload.get("adminEmail", ""),
            payload.get("vehicleId", ""),
            price=payload.get("price"),
            available=payload.get("available"),
        )
        return {"success": True, "vehicle": vehicle}
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))


@app.post("/api/admin/remove-owner")
async def admin_remove_owner(request: Request):
    payload = await request.json()
    try:
        res = db_manager.remove_owner(
            payload.get("adminEmail", ""),
            payload.get("targetEmail", ""),
        )
        return {"success": True, **res}
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.get("/")
def serve_root():
    return FileResponse(os.path.join(ROOT_DIR, "index.html"))


@app.get("/{file_path:path}")
def serve_static(file_path: str):
    safe_path = os.path.normpath(os.path.join(ROOT_DIR, file_path))
    if not safe_path.startswith(ROOT_DIR) or not os.path.isfile(safe_path):
        raise HTTPException(status_code=404, detail="Not Found")
    rel = os.path.relpath(safe_path, ROOT_DIR).replace("\\", "/")
    if rel.startswith("backend/") or rel.startswith(".vscode/"):
        raise HTTPException(status_code=403, detail="Forbidden")
    return FileResponse(safe_path)
