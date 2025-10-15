#!/bin/bash

# RTSP Vision Development Startup Script

echo "🚀 Starting RTSP Vision Development Environment"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command_exists python3; then
    echo -e "${RED}❌ Python 3 is not installed${NC}"
    exit 1
fi

if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    exit 1
fi

if ! command_exists npm; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

# Check MongoDB
if ! command_exists mongod; then
    echo -e "${YELLOW}⚠️  MongoDB not found in PATH. Make sure it's running.${NC}"
fi

echo -e "${GREEN}✅ Prerequisites check completed${NC}"

# Start MongoDB (if not running)
echo "🗄️  Starting MongoDB..."
if command_exists mongod; then
    if ! pgrep -x "mongod" > /dev/null; then
        mongod --fork --logpath /tmp/mongod.log --dbpath ~/data/db || echo -e "${YELLOW}⚠️  Could not start MongoDB automatically${NC}"
    else
        echo -e "${GREEN}✅ MongoDB is already running${NC}"
    fi
fi

# Setup backend
echo "🐍 Setting up Flask backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate || source venv/Scripts/activate

# Install dependencies
pip install -r requirements.txt

echo -e "${GREEN}✅ Backend setup completed${NC}"

# Start backend server in background
echo "🌐 Starting Flask server..."
python app.py &
BACKEND_PID=$!

echo -e "${GREEN}✅ Backend server started (PID: $BACKEND_PID)${NC}"

# Setup frontend
echo "⚛️  Setting up React frontend..."
cd ../frontend

# Install dependencies
npm install

echo -e "${GREEN}✅ Frontend setup completed${NC}"

# Start frontend server
echo "🌐 Starting React development server..."
npm start &
FRONTEND_PID=$!

echo -e "${GREEN}✅ Frontend server started (PID: $FRONTEND_PID)${NC}"

# Display information
echo ""
echo "🎉 RTSP Vision is starting up!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "📚 API Health: http://localhost:5000/api/health"
echo ""
echo "🛑 To stop the servers:"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "📖 Check the documentation in the docs/ folder for usage instructions."
echo ""

# Keep script running and handle cleanup
cleanup() {
    echo ""
    echo "🛑 Shutting down servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    echo "✅ Cleanup completed"
    exit 0
}

trap cleanup SIGINT SIGTERM

echo "Press Ctrl+C to stop all servers..."
wait