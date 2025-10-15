import React, { useState } from 'react';
import { Overlay } from '../types';
import './OverlayManager.css';

interface OverlayManagerProps {
  overlays: Overlay[];
  onOverlayCreate: (overlay: Omit<Overlay, '_id' | 'created_at' | 'updated_at'>) => void;
  onOverlayUpdate: (id: string, overlay: Partial<Overlay>) => void;
  onOverlayDelete: (id: string) => void;
}

const OverlayManager: React.FC<OverlayManagerProps> = ({
  overlays,
  onOverlayCreate,
  onOverlayUpdate,
  onOverlayDelete,
}) => {
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');
  const [editingOverlay, setEditingOverlay] = useState<Overlay | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'text' as 'text' | 'logo' | 'image',
    content: '',
    position: { x: 50, y: 50 },
    size: { width: 200, height: 50 },
    style: {
      color: '#ffffff',
      fontSize: 16,
      fontFamily: 'Arial, sans-serif',
      opacity: 1,
      backgroundColor: 'transparent',
      borderRadius: 0,
    },
    visible: true,
  });

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value,
        },
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.content) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingOverlay) {
      onOverlayUpdate(editingOverlay._id, formData);
      setEditingOverlay(null);
    } else {
      onOverlayCreate(formData);
    }

    resetForm();
    setActiveTab('list');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'text',
      content: '',
      position: { x: 50, y: 50 },
      size: { width: 200, height: 50 },
      style: {
        color: '#ffffff',
        fontSize: 16,
        fontFamily: 'Arial, sans-serif',
        opacity: 1,
        backgroundColor: 'transparent',
        borderRadius: 0,
      },
      visible: true,
    });
  };

  const handleEdit = (overlay: Overlay) => {
    setFormData({
      name: overlay.name,
      type: overlay.type,
      content: overlay.content,
      position: overlay.position,
      size: overlay.size,
      style: {
        color: overlay.style?.color || '#ffffff',
        fontSize: overlay.style?.fontSize || 16,
        fontFamily: overlay.style?.fontFamily || 'Arial, sans-serif',
        opacity: overlay.style?.opacity || 1,
        backgroundColor: overlay.style?.backgroundColor || 'transparent',
        borderRadius: overlay.style?.borderRadius || 0,
      },
      visible: overlay.visible,
    });
    setEditingOverlay(overlay);
    setActiveTab('create');
  };

  const handleToggleVisible = (overlay: Overlay) => {
    onOverlayUpdate(overlay._id, { visible: !overlay.visible });
  };

  return (
    <div className="overlay-manager">
      <div className="tab-header">
        <button
          className={`tab-button ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          Overlays ({overlays.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('create');
            if (editingOverlay) {
              setEditingOverlay(null);
              resetForm();
            }
          }}
        >
          {editingOverlay ? 'Edit Overlay' : 'Create New'}
        </button>
      </div>

      {activeTab === 'list' && (
        <div className="overlay-list">
          {overlays.length === 0 ? (
            <div className="empty-state">
              <p>No overlays created yet</p>
              <button onClick={() => setActiveTab('create')}>
                Create your first overlay
              </button>
            </div>
          ) : (
            overlays.map((overlay) => (
              <div key={overlay._id} className="overlay-item-card">
                <div className="overlay-header">
                  <h4>{overlay.name}</h4>
                  <div className="overlay-actions">
                    <button
                      className={`toggle-btn ${overlay.visible ? 'visible' : 'hidden'}`}
                      onClick={() => handleToggleVisible(overlay)}
                    >
                      {overlay.visible ? '👁️' : '👁️‍🗨️'}
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(overlay)}
                    >
                      ✏️
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm(`Delete overlay "${overlay.name}"?`)) {
                          onOverlayDelete(overlay._id);
                        }
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                
                <div className="overlay-info">
                  <span className="overlay-type">{overlay.type}</span>
                  <span className="overlay-position">
                    Position: {overlay.position.x}%, {overlay.position.y}%
                  </span>
                  <span className="overlay-size">
                    Size: {overlay.size.width}×{overlay.size.height}
                  </span>
                </div>
                
                <div className="overlay-preview">
                  {overlay.type === 'text' ? (
                    <span style={{ color: overlay.style?.color }}>
                      {overlay.content}
                    </span>
                  ) : (
                    <span>📷 {overlay.content.substring(0, 30)}...</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'create' && (
        <form className="overlay-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Overlay name"
              required
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
            >
              <option value="text">Text</option>
              <option value="logo">Logo</option>
              <option value="image">Image</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              Content * 
              {formData.type === 'text' ? '(Text)' : '(Image URL)'}
            </label>
            {formData.type === 'text' ? (
              <textarea
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Enter text content"
                rows={3}
                required
              />
            ) : (
              <input
                type="url"
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="https://example.com/image.png"
                required
              />
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>X Position (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.position.x}
                onChange={(e) => handleInputChange('position.x', parseInt(e.target.value))}
              />
            </div>
            <div className="form-group">
              <label>Y Position (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.position.y}
                onChange={(e) => handleInputChange('position.y', parseInt(e.target.value))}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Width (px)</label>
              <input
                type="number"
                min="10"
                max="800"
                value={formData.size.width}
                onChange={(e) => handleInputChange('size.width', parseInt(e.target.value))}
              />
            </div>
            <div className="form-group">
              <label>Height (px)</label>
              <input
                type="number"
                min="10"
                max="600"
                value={formData.size.height}
                onChange={(e) => handleInputChange('size.height', parseInt(e.target.value))}
              />
            </div>
          </div>

          {formData.type === 'text' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label>Color</label>
                  <input
                    type="color"
                    value={formData.style.color}
                    onChange={(e) => handleInputChange('style.color', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Font Size</label>
                  <input
                    type="number"
                    min="8"
                    max="72"
                    value={formData.style.fontSize}
                    onChange={(e) => handleInputChange('style.fontSize', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Font Family</label>
                <select
                  value={formData.style.fontFamily}
                  onChange={(e) => handleInputChange('style.fontFamily', e.target.value)}
                >
                  <option value="Arial, sans-serif">Arial</option>
                  <option value="Helvetica, sans-serif">Helvetica</option>
                  <option value="'Times New Roman', serif">Times New Roman</option>
                  <option value="'Courier New', monospace">Courier New</option>
                  <option value="Georgia, serif">Georgia</option>
                </select>
              </div>
            </>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Opacity</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={formData.style.opacity}
                onChange={(e) => handleInputChange('style.opacity', parseFloat(e.target.value))}
              />
              <span>{Math.round(formData.style.opacity * 100)}%</span>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editingOverlay ? 'Update Overlay' : 'Create Overlay'}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setEditingOverlay(null);
                setActiveTab('list');
              }}
              className="secondary-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default OverlayManager;