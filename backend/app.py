from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from dotenv import load_dotenv
import os
import json
from datetime import datetime

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Enable CORS for all routes
CORS(app, origins=os.getenv('CORS_ORIGINS', 'http://localhost:3000').split(','))

# MongoDB Configuration
client = MongoClient(os.getenv('MONGODB_URI', 'mongodb://localhost:27017/'))
db = client[os.getenv('DATABASE_NAME', 'rtspvision')]
overlays_collection = db.overlays
settings_collection = db.settings

# Custom JSON encoder for ObjectId
class JSONEncoder(json.JSONEncoder):
    def default(self, o):
        if isinstance(o, ObjectId):
            return str(o)
        return json.JSONEncoder.default(self, o)

app.json_encoder = JSONEncoder

# Helper function to serialize MongoDB documents
def serialize_doc(doc):
    if doc:
        doc['_id'] = str(doc['_id'])
    return doc

# Routes

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'RTSP Vision API',
        'version': '1.0.0',
        'endpoints': {
            'overlays': '/api/overlays',
            'settings': '/api/settings',
            'health': '/api/health'
        }
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    try:
        # Test MongoDB connection
        client.admin.command('ping')
        return jsonify({'status': 'healthy', 'database': 'connected'})
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 500

# Overlay CRUD Operations

@app.route('/api/overlays', methods=['GET'])
def get_overlays():
    """Get all overlays"""
    try:
        overlays = list(overlays_collection.find())
        for overlay in overlays:
            overlay['_id'] = str(overlay['_id'])
        return jsonify({'success': True, 'data': overlays})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """Get a specific overlay by ID"""
    try:
        overlay = overlays_collection.find_one({'_id': ObjectId(overlay_id)})
        if not overlay:
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        
        overlay['_id'] = str(overlay['_id'])
        return jsonify({'success': True, 'data': overlay})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays', methods=['POST'])
def create_overlay():
    """Create a new overlay"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'type', 'content', 'position', 'size']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Missing required field: {field}'}), 400
        
        # Create overlay document
        overlay = {
            'name': data['name'],
            'type': data['type'],  # 'text', 'logo', 'image'
            'content': data['content'],  # text content or image URL/path
            'position': {
                'x': data['position']['x'],
                'y': data['position']['y']
            },
            'size': {
                'width': data['size']['width'],
                'height': data['size']['height']
            },
            'style': data.get('style', {}),  # color, font, opacity, etc.
            'visible': data.get('visible', True),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = overlays_collection.insert_one(overlay)
        overlay['_id'] = str(result.inserted_id)
        
        return jsonify({'success': True, 'data': overlay}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['PUT'])
def update_overlay(overlay_id):
    """Update an existing overlay"""
    try:
        data = request.get_json()
        
        # Check if overlay exists
        existing_overlay = overlays_collection.find_one({'_id': ObjectId(overlay_id)})
        if not existing_overlay:
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        
        # Update fields
        update_data = {
            'updated_at': datetime.utcnow()
        }
        
        # Update only provided fields
        updatable_fields = ['name', 'type', 'content', 'position', 'size', 'style', 'visible']
        for field in updatable_fields:
            if field in data:
                update_data[field] = data[field]
        
        overlays_collection.update_one(
            {'_id': ObjectId(overlay_id)},
            {'$set': update_data}
        )
        
        # Return updated overlay
        updated_overlay = overlays_collection.find_one({'_id': ObjectId(overlay_id)})
        updated_overlay['_id'] = str(updated_overlay['_id'])
        
        return jsonify({'success': True, 'data': updated_overlay})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """Delete an overlay"""
    try:
        result = overlays_collection.delete_one({'_id': ObjectId(overlay_id)})
        
        if result.deleted_count == 0:
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        
        return jsonify({'success': True, 'message': 'Overlay deleted successfully'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# Settings CRUD Operations

@app.route('/api/settings', methods=['GET'])
def get_settings():
    """Get application settings"""
    try:
        settings = settings_collection.find_one({'type': 'app_settings'})
        if not settings:
            # Return default settings if none exist
            default_settings = {
                'type': 'app_settings',
                'rtsp_url': '',
                'video_quality': 'medium',
                'auto_play': False,
                'volume': 0.8,
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow()
            }
            return jsonify({'success': True, 'data': default_settings})
        
        settings['_id'] = str(settings['_id'])
        return jsonify({'success': True, 'data': settings})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/settings', methods=['POST', 'PUT'])
def save_settings():
    """Save or update application settings"""
    try:
        data = request.get_json()
        
        settings_data = {
            'type': 'app_settings',
            'rtsp_url': data.get('rtsp_url', ''),
            'video_quality': data.get('video_quality', 'medium'),
            'auto_play': data.get('auto_play', False),
            'volume': data.get('volume', 0.8),
            'updated_at': datetime.utcnow()
        }
        
        # Upsert settings (update if exists, create if not)
        result = settings_collection.update_one(
            {'type': 'app_settings'},
            {'$set': settings_data, '$setOnInsert': {'created_at': datetime.utcnow()}},
            upsert=True
        )
        
        # Get updated settings
        settings = settings_collection.find_one({'type': 'app_settings'})
        settings['_id'] = str(settings['_id'])
        
        return jsonify({'success': True, 'data': settings})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# RTSP Stream Validation
@app.route('/api/validate-stream', methods=['POST'])
def validate_stream():
    """Validate RTSP stream URL"""
    try:
        data = request.get_json()
        rtsp_url = data.get('rtsp_url')
        
        if not rtsp_url:
            return jsonify({'success': False, 'error': 'RTSP URL is required'}), 400
        
        # Basic URL validation (can be enhanced with actual stream testing)
        if not rtsp_url.startswith(('rtsp://', 'rtmp://')):
            return jsonify({'success': False, 'error': 'Invalid RTSP/RTMP URL format'}), 400
        
        # Here you could add actual stream connectivity testing using OpenCV or FFmpeg
        # For now, we'll just validate the URL format
        
        return jsonify({
            'success': True, 
            'message': 'Stream URL is valid',
            'url': rtsp_url
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# Error Handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'success': False, 'error': 'Internal server error'}), 500

if __name__ == '__main__':
    host = os.getenv('HOST', '0.0.0.0')
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    
    print(f"Starting RTSP Vision API server on {host}:{port}")
    print(f"Debug mode: {debug}")
    
    app.run(host=host, port=port, debug=debug)