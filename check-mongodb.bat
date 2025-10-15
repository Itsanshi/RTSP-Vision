@echo off
echo Checking MongoDB installation...
echo.

REM Check if MongoDB is installed
mongod --version >nul 2>&1
if errorlevel 1 (
    echo ⚠️  MongoDB is not installed or not in PATH
    echo.
    echo You have two options:
    echo 1. Install MongoDB Community Server locally
    echo 2. Use MongoDB Atlas (cloud)
    echo.
    echo For local installation:
    echo - Go to https://www.mongodb.com/try/download/community
    echo - Download and install MongoDB Community Server
    echo - Start MongoDB service
    echo.
    echo For cloud option:
    echo - Sign up at https://www.mongodb.com/cloud/atlas
    echo - Create a free cluster
    echo - Update the MONGODB_URI in backend/.env
    echo.
    pause
) else (
    echo ✅ MongoDB is installed
    
    REM Check if MongoDB is running
    netstat -an | findstr ":27017" >nul 2>&1
    if errorlevel 1 (
        echo ⚠️  MongoDB is not running
        echo.
        echo Starting MongoDB...
        net start MongoDB >nul 2>&1
        if errorlevel 1 (
            echo ❌ Could not start MongoDB service automatically
            echo Please start MongoDB manually:
            echo   net start MongoDB
            echo   OR
            echo   mongod --dbpath C:\data\db
        ) else (
            echo ✅ MongoDB started successfully
        )
    ) else (
        echo ✅ MongoDB is running on port 27017
    )
)

echo.
echo MongoDB setup check complete!
pause