import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Overlay } from '../types';
import OverlayRenderer from './OverlayRenderer';
import './VideoPlayer.css';

interface VideoPlayerProps {
  rtspUrl: string;
  overlays: Overlay[];
  volume: number;
  autoPlay: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  rtspUrl,
  overlays,
  volume,
  autoPlay
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentVolume, setCurrentVolume] = useState(volume);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      setCurrentVolume(volume);
    }
  }, [volume]);

  const handlePlay = useCallback(async () => {
    if (!rtspUrl) {
      setError('Please enter an RTSP URL first');
      return;
    }

    if (!videoRef.current) return;

    try {
      setIsLoading(true);
      setError(null);

      // For RTSP streams, we need to convert them to a web-compatible format
      // This is a simplified approach - in production, you'd use a media server
      // like FFmpeg or a streaming service to convert RTSP to HLS/WebRTC
      
      // For demonstration, we'll use a placeholder or converted stream
      const streamUrl = convertRtspToWeb(rtspUrl);
      
      videoRef.current.src = streamUrl;
      await videoRef.current.play();
      setIsPlaying(true);
    } catch (err) {
      setError(`Failed to load stream: ${err instanceof Error ? err.message : 'Unknown error'}`);
      console.error('Video play error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [rtspUrl]);

  useEffect(() => {
    if (autoPlay && rtspUrl) {
      handlePlay();
    }
  }, [autoPlay, rtspUrl, handlePlay]);

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setCurrentVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
  };

  // Convert RTSP URL to web-compatible format
  // In a real implementation, this would connect to a media server
  const convertRtspToWeb = (rtspUrl: string): string => {
    // For demo purposes, if it's already HTTP/HTTPS, use it directly
    if (rtspUrl.startsWith('http')) {
      return rtspUrl;
    }
    
    // For RTSP URLs, in production you would:
    // 1. Send to a media server (like FFmpeg) to convert to HLS
    // 2. Use WebRTC for real-time streaming
    // 3. Use a service like Wowza or Node Media Server
    
    // For now, we'll show a placeholder
    return 'data:video/mp4;base64,'; // This will cause an error, showing the limitation
  };

  const getPlaceholderContent = () => {
    if (error) {
      return (
        <div className="placeholder-content error">
          <h3>Stream Error</h3>
          <p>{error}</p>
          <p className="help-text">
            Note: Direct RTSP streaming in browsers requires a media server.
            Try using an HTTP stream URL or set up FFmpeg conversion.
          </p>
        </div>
      );
    }

    if (!rtspUrl) {
      return (
        <div className="placeholder-content">
          <h3>No Stream URL</h3>
          <p>Enter an RTSP URL in the settings to start streaming</p>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="placeholder-content">
          <h3>Loading Stream...</h3>
          <div className="loading-spinner"></div>
        </div>
      );
    }

    return (
      <div className="placeholder-content">
        <h3>Ready to Stream</h3>
        <p>Click play to start the video stream</p>
      </div>
    );
  };

  return (
    <div className="video-player">
      <div className="video-container">
        <video
          ref={videoRef}
          className="video-element"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={(e) => {
            setError('Failed to load video stream');
            setIsPlaying(false);
            setIsLoading(false);
          }}
          style={{ display: isPlaying ? 'block' : 'none' }}
        />
        
        {!isPlaying && (
          <div className="video-placeholder">
            {getPlaceholderContent()}
          </div>
        )}

        {/* Overlay Renderer */}
        <OverlayRenderer overlays={overlays.filter(overlay => overlay.visible)} />
      </div>

      <div className="video-controls">
        <div className="control-group">
          <button
            onClick={isPlaying ? handlePause : handlePlay}
            disabled={isLoading}
            className="play-button"
          >
            {isLoading ? 'Loading...' : isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>

        <div className="control-group">
          <label htmlFor="volume">Volume:</label>
          <input
            id="volume"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={currentVolume}
            onChange={handleVolumeChange}
            className="volume-slider"
          />
          <span className="volume-display">{Math.round(currentVolume * 100)}%</span>
        </div>

        {rtspUrl && (
          <div className="stream-info">
            <span className="stream-url">Stream: {rtspUrl}</span>
            <span className={`status ${isPlaying ? 'playing' : 'stopped'}`}>
              {isPlaying ? 'Playing' : 'Stopped'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;