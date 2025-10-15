from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import json
from datetime import datetime

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Enable CORS for all routes
CORS(app, origins=os.getenv('CORS_ORIGINS', 'http://localhost:3000').split(','))

# In-memory storage (for demo without MongoDB)
overlays_storage = []
settings_storage = {
    'rtsp_url': '',
    'video_quality': 'medium',
    'auto_play': False,
    'volume': 0.8
}

# Helper function to generate simple IDs
def generate_id():
    return str(len(overlays_storage) + 1)

# Routes

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'RTSP Vision API - Demo Mode (No MongoDB)',
        'version': '1.0.0',
        'status': 'Running without MongoDB',
        'endpoints': {
            'overlays': '/api/overlays',
            'settings': '/api/settings',
            'health': '/api/health'
        }
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy', 
        'database': 'in-memory (demo mode)',
        'message': 'MongoDB not required for demo'
    })

# Overlay CRUD Operations

@app.route('/api/overlays', methods=['GET'])
def get_overlays():
    """Get all overlays"""
    return jsonify({'success': True, 'data': overlays_storage})

@app.route('/api/overlays/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """Get a specific overlay by ID"""
    overlay = next((o for o in overlays_storage if o['_id'] == overlay_id), None)
    if not overlay:
        return jsonify({'success': False, 'error': 'Overlay not found'}), 404
    
    return jsonify({'success': True, 'data': overlay})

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
            '_id': generate_id(),
            'name': data['name'],
            'type': data['type'],
            'content': data['content'],
            'position': {
                'x': data['position']['x'],
                'y': data['position']['y']
            },
            'size': {
                'width': data['size']['width'],
                'height': data['size']['height']
            },
            'style': data.get('style', {}),
            'visible': data.get('visible', True),
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }
        
        overlays_storage.append(overlay)
        
        return jsonify({'success': True, 'data': overlay}), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['PUT'])
def update_overlay(overlay_id):
    """Update an existing overlay"""
    try:
        data = request.get_json()
        
        # Find overlay
        overlay_index = next((i for i, o in enumerate(overlays_storage) if o['_id'] == overlay_id), None)
        if overlay_index is None:
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        
        # Update overlay
        overlay = overlays_storage[overlay_index]
        updatable_fields = ['name', 'type', 'content', 'position', 'size', 'style', 'visible']
        for field in updatable_fields:
            if field in data:
                overlay[field] = data[field]
        
        overlay['updated_at'] = datetime.utcnow().isoformat()
        overlays_storage[overlay_index] = overlay
        
        return jsonify({'success': True, 'data': overlay})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/overlays/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """Delete an overlay"""
    try:
        overlay_index = next((i for i, o in enumerate(overlays_storage) if o['_id'] == overlay_id), None)
        if overlay_index is None:
            return jsonify({'success': False, 'error': 'Overlay not found'}), 404
        
        overlays_storage.pop(overlay_index)
        return jsonify({'success': True, 'message': 'Overlay deleted successfully'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# Settings Operations

@app.route('/api/settings', methods=['GET'])
def get_settings():
    """Get application settings"""
    return jsonify({'success': True, 'data': settings_storage})

@app.route('/api/settings', methods=['POST', 'PUT'])
def save_settings():
    """Save or update application settings"""
    try:
        data = request.get_json()
        
        settings_storage.update({
            'rtsp_url': data.get('rtsp_url', settings_storage['rtsp_url']),
            'video_quality': data.get('video_quality', settings_storage['video_quality']),
            'auto_play': data.get('auto_play', settings_storage['auto_play']),
            'volume': data.get('volume', settings_storage['volume']),
            'updated_at': datetime.utcnow().isoformat()
        })
        
        return jsonify({'success': True, 'data': settings_storage})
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
        
        # Basic URL validation
        if not rtsp_url.startswith(('rtsp://', 'rtmp://', 'http://', 'https://')):
            return jsonify({'success': False, 'error': 'Invalid stream URL format'}), 400
        
        return jsonify({
            'success': True, 
            'message': 'Stream URL format is valid',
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
    
    print("=" * 50)
    print("🚀 RTSP Vision API Server - Demo Mode")
    print("=" * 50)
    print(f"📍 Server: http://{host}:{port}")
    print(f"🔧 Debug mode: {debug}")
    print(f"💾 Database: In-memory storage (no MongoDB required)")
    print(f"🌐 CORS: Enabled for localhost:3000")
    print("=" * 50)
    print("✅ Ready to receive requests!")
    print("📚 Test the API: http://localhost:5000/api/health")
    print("=" * 50)
    
    app.run(host=host, port=port, debug=debug)