# RTSP Vision Setup Guide

## Prerequisites

Before setting up RTSP Vision, ensure you have the following installed:

### Required Software
- **Python 3.8+** - For the Flask backend
- **Node.js 14+** - For the React frontend
- **MongoDB** - For data storage
- **Git** - For version control

### Optional (for Production)
- **FFmpeg** - For advanced RTSP stream conversion
- **Docker** - For containerized deployment
- **Nginx** - For production web server

---

## Installation Steps

### 1. Clone the Repository
```bash
git clone <repository-url>
cd RTSPVision
```

### 2. Backend Setup (Flask)

#### Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables
Create a `.env` file in the `backend` directory:
```env
# Environment Configuration
FLASK_ENV=development
FLASK_DEBUG=True

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/
DATABASE_NAME=rtspvision

# Server Configuration
HOST=0.0.0.0
PORT=5000

# CORS Origins (for development)
CORS_ORIGINS=http://localhost:3000
```

#### Start MongoDB
**Windows:**
```bash
# Start MongoDB service
net start MongoDB
# Or run mongod directly
mongod --dbpath C:\data\db
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

#### Run the Backend Server
```bash
python app.py
```

The API server will start at `http://localhost:5000`

### 3. Frontend Setup (React)

#### Install Node.js Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the `frontend` directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

#### Start the Development Server
```bash
npm start
```

The React app will start at `http://localhost:3000`

---

## MongoDB Setup

### Local MongoDB Installation

#### Windows
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. Start MongoDB service from Services or command line

#### macOS (using Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian)
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### MongoDB Atlas (Cloud)
For production or if you prefer a cloud solution:

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get the connection string
4. Update the `MONGODB_URI` in your `.env` file:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/rtspvision?retryWrites=true&w=majority
```

---

## Development Workflow

### Starting the Application
1. Start MongoDB (if running locally)
2. Start the backend server: `cd backend && python app.py`
3. Start the frontend server: `cd frontend && npm start`
4. Open `http://localhost:3000` in your browser

### Making Changes
- Backend changes: The Flask server will auto-reload in debug mode
- Frontend changes: The React app will hot-reload automatically

### Testing the API
Use tools like Postman, curl, or the built-in browser developer tools to test API endpoints.

---

## Production Deployment

### Environment Configuration

#### Backend Production `.env`
```env
FLASK_ENV=production
FLASK_DEBUG=False
MONGODB_URI=mongodb://localhost:27017/
DATABASE_NAME=rtspvision_prod
HOST=0.0.0.0
PORT=5000
CORS_ORIGINS=https://your-domain.com
```

#### Frontend Production `.env`
```env
REACT_APP_API_URL=https://api.your-domain.com
```

### Building for Production

#### Frontend Build
```bash
cd frontend
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options

#### Option 1: Traditional Server Deployment
1. Set up a Linux server (Ubuntu/CentOS)
2. Install Python, Node.js, and MongoDB
3. Clone your repository
4. Set up environment variables
5. Use process managers like PM2 or systemd
6. Configure Nginx as a reverse proxy

#### Option 2: Docker Deployment
Create Docker containers for each component:

**Backend Dockerfile:**
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["python", "app.py"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:16-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
```

#### Option 3: Cloud Deployment
- **Backend**: Deploy to Heroku, AWS Lambda, or Google Cloud Run
- **Frontend**: Deploy to Netlify, Vercel, or AWS S3 + CloudFront
- **Database**: Use MongoDB Atlas or cloud-managed MongoDB

---

## Troubleshooting

### Common Issues

#### Backend Issues

**MongoDB Connection Error**
```
pymongo.errors.ServerSelectionTimeoutError: No servers found yet
```
**Solution:** Ensure MongoDB is running and the connection string is correct.

**Port Already in Use**
```
OSError: [Errno 98] Address already in use
```
**Solution:** Kill the process using port 5000 or change the PORT in `.env`.

**Import Errors**
```
ModuleNotFoundError: No module named 'flask'
```
**Solution:** Install dependencies with `pip install -r requirements.txt`.

#### Frontend Issues

**Module Not Found**
```
Cannot find module 'react'
```
**Solution:** Install dependencies with `npm install`.

**API Connection Error**
```
Failed to fetch
```
**Solution:** Ensure the backend is running and `REACT_APP_API_URL` is correct.

#### RTSP Streaming Issues

**Stream Not Playing**
- Verify the RTSP URL is accessible
- Check if the stream format is supported
- Consider using FFmpeg for stream conversion

**CORS Errors**
- Ensure `CORS_ORIGINS` includes your frontend URL
- For development, use `http://localhost:3000`

### Debug Mode

Enable debug logging by setting:
```env
FLASK_DEBUG=True
```

### Health Check
Visit `http://localhost:5000/api/health` to verify the API is running and database connection is working.

---

## Performance Optimization

### Backend Optimization
- Use connection pooling for MongoDB
- Implement caching for frequently accessed data
- Add request rate limiting
- Use a production WSGI server (Gunicorn, uWSGI)

### Frontend Optimization
- Enable React production build
- Implement code splitting
- Use CDN for static assets
- Optimize images and videos

### Database Optimization
- Create indexes for frequently queried fields
- Monitor query performance
- Use MongoDB aggregation pipelines for complex queries

---

## Security Considerations

### API Security
- Implement authentication and authorization
- Add request validation and sanitization
- Use HTTPS in production
- Implement rate limiting

### Database Security
- Use authentication for MongoDB
- Encrypt data at rest and in transit
- Regular security updates
- Network security (firewall, VPN)

### RTSP Security
- Use secure RTSP URLs (RTSPS)
- Implement stream authentication
- Monitor for unauthorized access
- Network segmentation for cameras

---

## Support

For additional help:
1. Check the [API Documentation](api-documentation.md)
2. Review the [User Guide](user-guide.md)
3. Search existing issues in the repository
4. Create a new issue with detailed information about your problem

---

## Next Steps

After successful setup:
1. Read the [User Guide](user-guide.md) to learn how to use the application
2. Test with sample RTSP streams
3. Create your first overlays
4. Configure your actual RTSP camera streams