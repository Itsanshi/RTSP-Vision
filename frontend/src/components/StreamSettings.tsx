import React, { useState } from 'react';
import { Settings } from '../types';
import * as api from '../services/api';
import './StreamSettings.css';

interface StreamSettingsProps {
  settings: Settings;
  onSettingsUpdate: (settings: Settings) => void;
}

const StreamSettings: React.FC<StreamSettingsProps> = ({
  settings,
  onSettingsUpdate,
}) => {
  const [formData, setFormData] = useState(settings);
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean;
    message: string;
  } | null>(null);

  const handleInputChange = (field: keyof Settings, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleValidateStream = async () => {
    if (!formData.rtsp_url) {
      setValidationResult({
        isValid: false,
        message: 'Please enter an RTSP URL first',
      });
      return;
    }

    setIsValidating(true);
    setValidationResult(null);

    try {
      const response = await api.validateStream(formData.rtsp_url);
      setValidationResult({
        isValid: response.success,
        message: response.success ? response.data.message : response.error || 'Validation failed',
      });
    } catch (error) {
      setValidationResult({
        isValid: false,
        message: 'Network error during validation',
      });
    } finally {
      setIsValidating(false);
    }
  };

  const handleSave = () => {
    onSettingsUpdate(formData);
    setValidationResult(null);
  };

  const sampleRtspUrls = [
    'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov',
    'rtsp://rtsp.stream/pattern',
    'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  ];

  return (
    <div className="stream-settings">
      <h3>Stream Settings</h3>
      
      <div className="settings-form">
        <div className="form-group">
          <label>RTSP Stream URL *</label>
          <input
            type="url"
            value={formData.rtsp_url}
            onChange={(e) => handleInputChange('rtsp_url', e.target.value)}
            placeholder="rtsp://your-stream-url:554/stream"
            className="url-input"
          />
          <button
            onClick={handleValidateStream}
            disabled={isValidating || !formData.rtsp_url}
            className="validate-btn"
          >
            {isValidating ? 'Validating...' : 'Test Stream'}
          </button>
        </div>

        {validationResult && (
          <div className={`validation-result ${validationResult.isValid ? 'success' : 'error'}`}>
            {validationResult.message}
          </div>
        )}

        <div className="sample-urls">
          <label>Sample URLs (for testing):</label>
          <div className="url-samples">
            {sampleRtspUrls.map((url, index) => (
              <button
                key={index}
                onClick={() => handleInputChange('rtsp_url', url)}
                className="sample-url-btn"
                title={url}
              >
                Sample {index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Video Quality</label>
            <select
              value={formData.video_quality}
              onChange={(e) => handleInputChange('video_quality', e.target.value as 'low' | 'medium' | 'high')}
            >
              <option value="low">Low (480p)</option>
              <option value="medium">Medium (720p)</option>
              <option value="high">High (1080p)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Default Volume</label>
            <div className="volume-control">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={formData.volume}
                onChange={(e) => handleInputChange('volume', parseFloat(e.target.value))}
                className="volume-slider"
              />
              <span className="volume-display">
                {Math.round(formData.volume * 100)}%
              </span>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.auto_play}
              onChange={(e) => handleInputChange('auto_play', e.target.checked)}
            />
            Auto-play stream when URL is set
          </label>
        </div>

        <div className="form-actions">
          <button onClick={handleSave} className="save-btn">
            Save Settings
          </button>
        </div>
      </div>

      <div className="stream-info">
        <h4>RTSP Information</h4>
        <div className="info-content">
          <p>
            <strong>Note:</strong> Direct RTSP streaming in web browsers has limitations.
            For production use, consider:
          </p>
          <ul>
            <li>Use FFmpeg to convert RTSP to HLS or WebRTC</li>
            <li>Set up a media server (Wowza, Node Media Server)</li>
            <li>Use WebRTC for real-time streaming</li>
          </ul>
          <p>
            The sample URLs provided are for testing purposes and may not always be available.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StreamSettings;