@echo off
REM RTSP Vision Development Startup Script for Windows

echo 🚀 Starting RTSP Vision Development Environment

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo ✅ Prerequisites check completed

REM Setup and start backend
echo 🐍 Setting up Flask backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
pip install -r requirements.txt

echo ✅ Backend setup completed

REM Start backend server
echo 🌐 Starting Flask server...
start "RTSP Vision Backend" cmd /k "python app.py"

REM Setup and start frontend
echo ⚛️ Setting up React frontend...
cd ..\frontend

REM Install dependencies
call npm install

echo ✅ Frontend setup completed

REM Start frontend server
echo 🌐 Starting React development server...
start "RTSP Vision Frontend" cmd /k "npm start"

echo.
echo 🎉 RTSP Vision is starting up!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo 📚 API Health: http://localhost:5000/api/health
echo.
echo 📖 Check the documentation in the docs/ folder for usage instructions.
echo.
echo Press any key to exit this script (servers will continue running)...
pause >nul