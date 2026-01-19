import os
import re
import threading
import time
from typing import Dict, Any

from flask import Flask, jsonify
import serial

SERIAL_PORT = os.environ.get("SERIAL_PORT", "COM7")
BAUD_RATE = int(os.environ.get("BAUD_RATE", "9600"))
POLL_DELAY_SEC = float(os.environ.get("POLL_DELAY_SEC", "0.2"))

app = Flask(__name__)
latest_reading: Dict[str, Any] = {
    "motion": False,
    "light": True,
    "temperature": 24.5,
    "humidity": 45.0,
    "smokeDetected": False,
    "gasLevel": 120,
    "lastUpdated": None,
}
pattern = re.compile(
    r"Motion:\s*(YES|NO)\s*\|\s*"
    r"Light:\s*(BRIGHT|DARK)\s*\|\s*"
    r"Temp:\s*([-+]?[0-9]*\.?[0-9]+)\s*C\s*\|\s*"
    r"Humidity:\s*([-+]?[0-9]*\.?[0-9]+)\s*%\s*\|\s*"
    r"Smoke:\s*(DETECTED|SAFE|CLEAR)",
    re.IGNORECASE,
)


def parse_line(line: str) -> Dict[str, Any] | None:
    match = pattern.search(line)
    if not match:
        return None

    motion_raw, light_raw, temp_raw, humidity_raw, smoke_raw = match.groups()
    smoke_detected = smoke_raw.strip().upper() == "DETECTED"
    gas_level = 350 if smoke_detected else 120

    return {
        "motion": motion_raw.strip().upper() == "YES",
        "light": light_raw.strip().upper() == "BRIGHT",
        "temperature": float(temp_raw),
        "humidity": float(humidity_raw),
        "smokeDetected": smoke_detected,
        "gasLevel": gas_level,
        "lastUpdated": time.time(),
    }


def serial_reader() -> None:
    global latest_reading
    while True:
        try:
            with serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1) as ser:
                while True:
                    raw = ser.readline().decode("utf-8", errors="ignore").strip()
                    if not raw:
                        time.sleep(POLL_DELAY_SEC)
                        continue
                    parsed = parse_line(raw)
                    if parsed:
                        latest_reading = parsed
        except serial.SerialException as exc:
            print(f"[serial] Error: {exc}. Retrying in 5s...")
            time.sleep(5)
        except Exception as exc:  # noqa: BLE001
            print(f"[serial] Unexpected error: {exc}. Retrying in 5s...")
            time.sleep(5)


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = os.environ.get("CORS_ORIGIN", "*")
    response.headers["Access-Control-Allow-Methods"] = "GET, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/api/latest", methods=["GET"])
def get_latest():
    return jsonify(latest_reading)


if __name__ == "__main__":
    thread = threading.Thread(target=serial_reader, daemon=True)
    thread.start()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=False)
