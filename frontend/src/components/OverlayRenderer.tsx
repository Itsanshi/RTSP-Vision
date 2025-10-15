import React from 'react';
import { Overlay } from '../types';
import './OverlayRenderer.css';

interface OverlayRendererProps {
  overlays: Overlay[];
}

const OverlayRenderer: React.FC<OverlayRendererProps> = ({ overlays }) => {
  return (
    <div className="overlay-container">
      {overlays.map((overlay) => (
        <div
          key={overlay._id}
          className={`overlay-item overlay-${overlay.type}`}
          style={{
            position: 'absolute',
            left: `${overlay.position.x}%`,
            top: `${overlay.position.y}%`,
            width: `${overlay.size.width}px`,
            height: `${overlay.size.height}px`,
            color: overlay.style?.color || '#ffffff',
            fontSize: overlay.style?.fontSize || 16,
            fontFamily: overlay.style?.fontFamily || 'Arial, sans-serif',
            opacity: overlay.style?.opacity || 1,
            backgroundColor: overlay.style?.backgroundColor || 'transparent',
            borderRadius: overlay.style?.borderRadius || 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          {overlay.type === 'text' && (
            <span className="overlay-text">{overlay.content}</span>
          )}
          
          {(overlay.type === 'logo' || overlay.type === 'image') && (
            <img
              src={overlay.content}
              alt={overlay.name}
              className="overlay-image"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
              onError={(e) => {
                // Handle broken images
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  parent.innerHTML = `<span class="error-text">Image Error</span>`;
                }
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default OverlayRenderer;