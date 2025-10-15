@echo off
echo Starting RTSP Vision Application...
echo.

REM Check if Node.js is available
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://python.org/
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Start Frontend
echo.
echo 🚀 Starting React Frontend...
cd frontend
start "RTSP Vision Frontend" cmd /k "npm start"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start Backend
echo.
echo 🚀 Starting Flask Backend...
cd ..\backend
start "RTSP Vision Backend" cmd /k "python app.py"

echo.
echo 🎉 RTSP Vision is starting up!
echo.
echo 📱 Frontend will open at: http://localhost:3000
echo 🔧 Backend API running at: http://localhost:5000
echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause