@echo off
echo ====================================
echo ESP8266 Environment Monitor Dashboard
echo ====================================
echo.
echo Starting Flask backend server...
echo (Reading from COM7 at 9600 baud)
echo.

start cmd /k "python server.py"

timeout /t 3 /nobreak >nul

echo.
echo Starting React frontend...
echo.

npm run dev
