# 🚀 How to Run RTSP Vision Application

## 📋 Prerequisites Check

Before running, make sure you have:
- ✅ **Python 3.8+** installed
- ✅ **Node.js 14+** installed  
- ✅ Internet connection (for downloading packages)

## 🎯 **Quick Start Guide**

### Step 1: Open Terminal/Command Prompt
```bash
# Navigate to your project
cd "C:\Users\HP\Desktop\RTSPVision"
```

### Step 2: Start the Backend (Flask Server)

#### Option A: Demo Mode (No MongoDB Required) - RECOMMENDED
```bash
cd backend
python app_demo.py
```

#### Option B: Full Mode (Requires MongoDB)
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Expected Output:**
```
🚀 RTSP Vision API Server - Demo Mode
📍 Server: http://0.0.0.0:5000
✅ Ready to receive requests!
```

### Step 3: Start the Frontend (React App)
**Open a NEW terminal/command prompt** and run:
```bash
cd "C:\Users\HP\Desktop\RTSPVision\frontend"
npm start
```

**Expected Output:**
```
Starting the development server...
Local:            http://localhost:3000
```

### Step 4: Access the Application
- Open your web browser
- Go to: **http://localhost:3000**
- You should see the RTSP Vision application!

## 🎉 **What You'll See**

### Main Interface:
1. **Header**: "RTSP Vision" title
2. **Video Section**: Black video player area
3. **Controls Panel**: Two tabs
   - **Stream Settings**: Configure RTSP URL
   - **Overlays**: Manage text/image overlays

### Test the Application:

#### 1. **Test Stream Settings**
- Click "Stream Settings" tab
- Try one of the sample URLs (click "Sample 1", "Sample 2", etc.)
- Click "Test Stream" button
- Click "Save Settings"

#### 2. **Test Video Player**
- Click the "Play" button in the video section
- Adjust volume with the slider
- Note: RTSP streams may not work directly in browsers (this is normal)

#### 3. **Test Overlay Creation**
- Click "Overlays" tab  
- Click "Create New"
- Fill in the form:
  - **Name**: "Test Overlay"
  - **Type**: "Text" 
  - **Content**: "Hello RTSP Vision!"
  - **Position**: X=20, Y=20
  - **Size**: Width=200, Height=40
- Click "Create Overlay"
- You should see the overlay appear in the list

#### 4. **Test Overlay Management**
- Toggle overlay visibility with the eye icon (👁️)
- Edit overlay with the pencil icon (✏️)
- Delete overlay with the trash icon (🗑️)

## ✅ **Success Indicators**

You'll know it's working when:
- ✅ Backend shows "Ready to receive requests!" 
- ✅ Frontend opens at http://localhost:3000
- ✅ You can create and manage overlays
- ✅ Settings can be saved and loaded
- ✅ No error messages in browser console

## 🐛 **Troubleshooting**

### Backend Issues:
**Error: "No module named 'flask'"**
```bash
cd backend
pip install flask flask-cors python-dotenv
python app_demo.py
```

**Error: "Port already in use"**
- Close any existing Python processes
- Or change port in backend/.env file

### Frontend Issues:
**Error: "command not found: npm"**
- Install Node.js from https://nodejs.org/

**Error: "Cannot find module"**
```bash
cd frontend
npm install
npm start
```

### Browser Issues:
**Page not loading**
- Make sure both servers are running
- Try refreshing the page
- Check browser console for errors (F12)

## 📱 **Application URLs**

Once running:
- **Frontend**: http://localhost:3000 (Main application)
- **Backend API**: http://localhost:5000 (API server)
- **API Health**: http://localhost:5000/api/health (Server status)

## 🎯 **Demo Features to Try**

### 1. **Stream Configuration**
- Use sample HTTP video URLs (they work better than RTSP in browsers)
- Test different video quality settings
- Try auto-play feature

### 2. **Text Overlays**
- Create overlays with different colors
- Try different font sizes and families  
- Position overlays in different corners

### 3. **Image Overlays**
- Use public image URLs (e.g., from imgur, unsplash)
- Try different overlay sizes
- Test logo positioning

### 4. **Real-time Updates**
- Create an overlay and toggle its visibility
- Edit overlay position and see changes instantly
- Add multiple overlays and manage them

## 🔄 **Restarting the Application**

To restart:
1. **Stop servers**: Press `Ctrl+C` in both terminal windows
2. **Restart backend**: `python app_demo.py` 
3. **Restart frontend**: `npm start`
4. **Refresh browser**: F5 or Ctrl+R

## 📞 **Need Help?**

If you encounter issues:
1. Check both terminal windows for error messages
2. Verify prerequisites are installed
3. Try the demo mode first (app_demo.py)
4. Check browser developer tools (F12) for JavaScript errors

## 🎉 **Enjoy Your RTSP Vision Application!**

You now have a fully functional web application for RTSP streaming with custom overlay management!