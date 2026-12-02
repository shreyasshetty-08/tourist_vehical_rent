"""
DriveEase - Full-Stack Python Entrypoint (HTML, CSS, JS + Python FastAPI + PostgreSQL)
Supports Laptop browsers and Smartphone browsers on the same Wi-Fi/hotspot.
Run: python main.py
"""

import os
import socket
import uvicorn


def get_lan_ip() -> str | None:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except Exception:
        return None


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    lan_ip = get_lan_ip()
    print(f"🚀 DriveEase Python Full-Stack Server starting on port {port}")
    print(f"💻 Open on Laptop:     http://localhost:{port}/index.html")
    if lan_ip:
        print(f"📱 Open on Smartphone: http://{lan_ip}:{port}/index.html (same Wi-Fi / Hotspot)")
    uvicorn.run("backend.main:app", host="0.0.0.0", port=port, log_level="info")
