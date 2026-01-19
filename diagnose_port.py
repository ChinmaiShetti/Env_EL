# COM Port Diagnostic Tool
# This script helps identify what's blocking COM7

import serial
import serial.tools.list_ports
import sys

print("=" * 60)
print("ESP8266 COM PORT DIAGNOSTIC")
print("=" * 60)

# List all available ports
print("\n1. Available COM Ports:")
print("-" * 60)
ports = serial.tools.list_ports.comports()
if not ports:
    print("   ❌ No COM ports detected!")
else:
    for port in ports:
        print(f"   ✓ {port.device}: {port.description}")
        if "CH340" in port.description or "CP210" in port.description or "FTDI" in port.description:
            print(f"      → This looks like ESP8266/Arduino!")

# Try to open COM7
print("\n2. Testing COM7 Access:")
print("-" * 60)
try:
    ser = serial.Serial("COM7", 9600, timeout=1)
    print("   ✅ COM7 is available and accessible!")
    ser.close()
except serial.SerialException as e:
    if "PermissionError" in str(e) or "Access is denied" in str(e):
        print("   ❌ COM7 is LOCKED by another program!")
        print("\n   Common causes:")
        print("   • Arduino IDE Serial Monitor is open")
        print("   • Another Python script is using COM7")
        print("   • PuTTY or other serial terminal is connected")
        print("\n   Solution:")
        print("   1. Close Arduino IDE Serial Monitor (or close Arduino IDE)")
        print("   2. Close any serial terminal programs (PuTTY, Tera Term, etc.)")
        print("   3. Restart this diagnostic script")
    elif "FileNotFoundError" in str(e) or "could not open port" in str(e):
        print("   ❌ COM7 does not exist!")
        print("\n   Solution:")
        print("   1. Check if ESP8266 is plugged in via USB")
        print("   2. Check Arduino IDE → Tools → Port for actual port")
        print("   3. Set correct port: set SERIAL_PORT=COM3")
    else:
        print(f"   ❌ Unexpected error: {e}")
except Exception as e:
    print(f"   ❌ Error: {e}")

print("\n" + "=" * 60)
print("NEXT STEPS:")
print("=" * 60)
print("1. Fix the issues above")
print("2. Run: python server.py")
print("3. In another terminal: npm run dev")
print("4. Open browser: http://localhost:3000")
print("=" * 60)
