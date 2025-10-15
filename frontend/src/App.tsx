import React, { useState, useEffect } from 'react';
import './App.css';
import VideoPlayer from './components/VideoPlayer';
import OverlayManager from './components/OverlayManager';
import StreamSettings from './components/StreamSettings';
import { Overlay, Settings } from './types';
import * as api from './services/api';

const App: React.FC = () => {
  const [overlays, setOverlays] = useState<Overlay[]>([]);
  const [settings, setSettings] = useState<Settings>({
    rtsp_url: '',
    video_quality: 'medium',
    auto_play: false,
    volume: 0.8
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [overlaysResponse, settingsResponse] = await Promise.all([
        api.getOverlays(),
        api.getSettings()
      ]);

      if (overlaysResponse.success) {
        setOverlays(overlaysResponse.data);
      }

      if (settingsResponse.success) {
        setSettings(settingsResponse.data);
      }
    } catch (err) {
      setError('Failed to load initial data');
      console.error('Error loading initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayCreate = async (overlayData: Omit<Overlay, '_id' | 'created_at' | 'updated_at'>) => {
    try {
      const response = await api.createOverlay(overlayData);
      if (response.success) {
        setOverlays([...overlays, response.data]);
      }
    } catch (err) {
      setError('Failed to create overlay');
      console.error('Error creating overlay:', err);
    }
  };

  const handleOverlayUpdate = async (id: string, overlayData: Partial<Overlay>) => {
    try {
      const response = await api.updateOverlay(id, overlayData);
      if (response.success) {
        setOverlays(overlays.map(overlay => 
          overlay._id === id ? response.data : overlay
        ));
      }
    } catch (err) {
      setError('Failed to update overlay');
      console.error('Error updating overlay:', err);
    }
  };

  const handleOverlayDelete = async (id: string) => {
    try {
      const response = await api.deleteOverlay(id);
      if (response.success) {
        setOverlays(overlays.filter(overlay => overlay._id !== id));
      }
    } catch (err) {
      setError('Failed to delete overlay');
      console.error('Error deleting overlay:', err);
    }
  };

  const handleSettingsUpdate = async (newSettings: Settings) => {
    try {
      const response = await api.saveSettings(newSettings);
      if (response.success) {
        setSettings(response.data);
      }
    } catch (err) {
      setError('Failed to save settings');
      console.error('Error saving settings:', err);
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">Loading RTSP Vision...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>RTSP Vision</h1>
          <p>Live streaming with custom overlays</p>
        </header>

        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <div className="main-content">
          <div className="video-section">
            <VideoPlayer 
              rtspUrl={settings.rtsp_url}
              overlays={overlays}
              volume={settings.volume}
              autoPlay={settings.auto_play}
            />
          </div>

          <div className="controls-section">
            <div className="tabs">
              <StreamSettings 
                settings={settings}
                onSettingsUpdate={handleSettingsUpdate}
              />
              
              <OverlayManager
                overlays={overlays}
                onOverlayCreate={handleOverlayCreate}
                onOverlayUpdate={handleOverlayUpdate}
                onOverlayDelete={handleOverlayDelete}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;