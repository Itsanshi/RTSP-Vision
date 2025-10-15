# RTSP Vision API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
Currently, no authentication is required for API access.

---

## Endpoints

### Health Check

#### GET `/api/health`
Check the API and database connection status.

**Response:**
```json
{
  "status": "healthy",
  "database": "connected"
}
```

---

### Overlay Management

#### GET `/api/overlays`
Retrieve all overlays.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60a7b8c8d4f1a2b3c4d5e6f7",
      "name": "Logo Overlay",
      "type": "logo",
      "content": "https://example.com/logo.png",
      "position": { "x": 10, "y": 10 },
      "size": { "width": 150, "height": 50 },
      "style": {
        "opacity": 0.8,
        "borderRadius": 5
      },
      "visible": true,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### GET `/api/overlays/{id}`
Retrieve a specific overlay by ID.

**Parameters:**
- `id` (string): Overlay ID

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60a7b8c8d4f1a2b3c4d5e6f7",
    "name": "Logo Overlay",
    "type": "logo",
    "content": "https://example.com/logo.png",
    "position": { "x": 10, "y": 10 },
    "size": { "width": 150, "height": 50 },
    "visible": true
  }
}
```

#### POST `/api/overlays`
Create a new overlay.

**Request Body:**
```json
{
  "name": "Text Overlay",
  "type": "text",
  "content": "Live Stream",
  "position": { "x": 50, "y": 90 },
  "size": { "width": 200, "height": 40 },
  "style": {
    "color": "#ffffff",
    "fontSize": 18,
    "fontFamily": "Arial, sans-serif",
    "opacity": 1,
    "backgroundColor": "rgba(0,0,0,0.5)",
    "borderRadius": 4
  },
  "visible": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60a7b8c8d4f1a2b3c4d5e6f8",
    "name": "Text Overlay",
    "type": "text",
    "content": "Live Stream",
    "position": { "x": 50, "y": 90 },
    "size": { "width": 200, "height": 40 },
    "style": {
      "color": "#ffffff",
      "fontSize": 18,
      "fontFamily": "Arial, sans-serif",
      "opacity": 1,
      "backgroundColor": "rgba(0,0,0,0.5)",
      "borderRadius": 4
    },
    "visible": true,
    "created_at": "2024-01-15T10:35:00Z",
    "updated_at": "2024-01-15T10:35:00Z"
  }
}
```

#### PUT `/api/overlays/{id}`
Update an existing overlay.

**Parameters:**
- `id` (string): Overlay ID

**Request Body:** (partial update supported)
```json
{
  "position": { "x": 20, "y": 20 },
  "visible": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60a7b8c8d4f1a2b3c4d5e6f8",
    "name": "Text Overlay",
    "position": { "x": 20, "y": 20 },
    "visible": false,
    "updated_at": "2024-01-15T11:00:00Z"
  }
}
```

#### DELETE `/api/overlays/{id}`
Delete an overlay.

**Parameters:**
- `id` (string): Overlay ID

**Response:**
```json
{
  "success": true,
  "message": "Overlay deleted successfully"
}
```

---

### Settings Management

#### GET `/api/settings`
Retrieve application settings.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60a7b8c8d4f1a2b3c4d5e6f9",
    "type": "app_settings",
    "rtsp_url": "rtsp://example.com:554/stream",
    "video_quality": "medium",
    "auto_play": false,
    "volume": 0.8,
    "created_at": "2024-01-15T10:00:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

#### POST/PUT `/api/settings`
Save or update application settings.

**Request Body:**
```json
{
  "rtsp_url": "rtsp://new-stream.com:554/live",
  "video_quality": "high",
  "auto_play": true,
  "volume": 0.9
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60a7b8c8d4f1a2b3c4d5e6f9",
    "type": "app_settings",
    "rtsp_url": "rtsp://new-stream.com:554/live",
    "video_quality": "high",
    "auto_play": true,
    "volume": 0.9,
    "updated_at": "2024-01-15T11:15:00Z"
  }
}
```

---

### Stream Validation

#### POST `/api/validate-stream`
Validate an RTSP stream URL.

**Request Body:**
```json
{
  "rtsp_url": "rtsp://example.com:554/stream"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Stream URL is valid",
  "url": "rtsp://example.com:554/stream"
}
```

---

## Data Models

### Overlay Object
```typescript
interface Overlay {
  _id: string;
  name: string;
  type: 'text' | 'logo' | 'image';
  content: string; // Text content or image URL
  position: {
    x: number; // Percentage (0-100)
    y: number; // Percentage (0-100)
  };
  size: {
    width: number; // Pixels
    height: number; // Pixels
  };
  style?: {
    color?: string; // For text overlays
    fontSize?: number; // For text overlays
    fontFamily?: string; // For text overlays
    opacity?: number; // 0-1
    backgroundColor?: string; // CSS color
    borderRadius?: number; // Pixels
  };
  visible: boolean;
  created_at: string; // ISO 8601 datetime
  updated_at: string; // ISO 8601 datetime
}
```

### Settings Object
```typescript
interface Settings {
  _id?: string;
  type: 'app_settings';
  rtsp_url: string;
  video_quality: 'low' | 'medium' | 'high';
  auto_play: boolean;
  volume: number; // 0-1
  created_at?: string; // ISO 8601 datetime
  updated_at?: string; // ISO 8601 datetime
}
```

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created (for POST requests)
- `400` - Bad Request (validation errors)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

---

## Usage Examples

### Creating a Text Overlay
```bash
curl -X POST http://localhost:5000/api/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Stream Title",
    "type": "text",
    "content": "Live Event 2024",
    "position": {"x": 50, "y": 10},
    "size": {"width": 300, "height": 50},
    "style": {
      "color": "#ffffff",
      "fontSize": 24,
      "fontFamily": "Arial, sans-serif",
      "backgroundColor": "rgba(0,0,0,0.7)"
    },
    "visible": true
  }'
```

### Updating Stream Settings
```bash
curl -X POST http://localhost:5000/api/settings \
  -H "Content-Type: application/json" \
  -d '{
    "rtsp_url": "rtsp://your-camera.local:554/stream1",
    "video_quality": "high",
    "auto_play": false,
    "volume": 0.8
  }'
```

### Positioning Overlays
Position coordinates are in percentages:
- `x: 0, y: 0` = Top-left corner
- `x: 50, y: 50` = Center
- `x: 100, y: 100` = Bottom-right corner (overlay may overflow)

### Overlay Types
1. **Text**: Display custom text with styling options
2. **Logo**: Display company logos or branding images
3. **Image**: Display any image overlay

---

## Rate Limiting
Currently, no rate limiting is implemented. In production, consider implementing rate limiting for API protection.

## CORS
CORS is enabled for `http://localhost:3000` by default. Update the `CORS_ORIGINS` environment variable for production deployments.