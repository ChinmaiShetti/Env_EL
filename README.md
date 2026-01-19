# Minimal Smart Environment Dashboard

Real-time IoT dashboard for ESP8266 environmental monitoring system. Original Figma design: https://www.figma.com/design/eUkJQtLMM9Xl4Mo0UesBcz/Minimal-Smart-Environment-Dashboard

## 📊 Features

- **Real-time sensor monitoring** (updates every 2 seconds)
- **Motion Detection** (PIR sensor on D5)
- **Light Condition** (LDR sensor on D6)  
- **Temperature & Humidity** (DHT22 on D7)
- **Gas/Smoke Detection** (MQ2 on D1)
- **Minimalist Figma design** preserved exactly as imported

## 🔧 Hardware Requirements

- ESP8266 (NodeMCU/Wemos D1 Mini)
- DHT22 temperature & humidity sensor
- PIR motion sensor
- LDR light sensor
- MQ2 gas/smoke sensor
- USB cable for serial communication

## 🚀 Quick Start

### 1. Upload Arduino Code
Upload the provided Arduino sketch to your ESP8266 via Arduino IDE. Make sure it's connected via USB and note the COM port (currently: **COM7**).

### 2. Install Dependencies
```bash
npm install
pip install flask pyserial
```

### 3. Run Everything
**Option A - Automatic (Windows)**:
```bash
start.bat
```

**Option B - Manual**:
```bash
# Terminal 1: Start Flask backend
python server.py

# Terminal 2: Start React frontend  
npm run dev
```

### 4. Open Dashboard
Navigate to `http://localhost:5173` in your browser.

## ⚙️ Configuration

### Change Serial Port
If your ESP8266 is on a different port, set environment variable:
```bash
# Windows
set SERIAL_PORT=COM3
python server.py

# Linux/Mac
SERIAL_PORT=/dev/ttyUSB0 python server.py
```

### Backend API Settings
- **Port**: 5000 (change via `PORT` env var)
- **Baud Rate**: 9600 (change via `BAUD_RATE` env var)  
- **CORS**: Enabled for all origins

### Frontend API URL
Default: `http://localhost:5000`  
To change, create `.env` file:
```
VITE_API_URL=http://localhost:5000
```

## 🔍 Troubleshooting

### "COM port not found" Error
1. Check Arduino IDE → Tools → Port to verify correct COM port
2. Close Arduino IDE Serial Monitor (it locks the port)
3. Update `SERIAL_PORT` environment variable if needed

### Sensors showing old/stale data
1. Verify ESP8266 is powered and running
2. Open Arduino IDE Serial Monitor to check output format
3. Check Flask terminal for parsing errors
4. Refresh browser page

### "Module not found" errors
```bash
pip install flask pyserial
npm install
```

## 📡 Data Format

Arduino serial output (9600 baud):
```
Motion: YES | Light: BRIGHT | Temp: 24.5 C | Humidity: 65.0 % | Smoke: SAFE
```

API endpoint: `GET http://localhost:5000/api/latest`
```json
{
  "motion": true,
  "light": true, 
  "temperature": 24.5,
  "humidity": 65.0,
  "gasLevel": 120,
  "smokeDetected": false,
  "lastUpdated": 1737285836.5
}
```

## 🎨 Design

The dashboard uses the exact Figma design with:
- Minimalist black & white aesthetic
- Space Grotesk font for headings
- Green (normal) / Yellow (warning) / Red (alert) status indicators
- Responsive grid layout
- Hover effects and smooth transitions