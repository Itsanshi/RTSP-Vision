export interface Overlay {
  _id: string;
  name: string;
  type: 'text' | 'logo' | 'image';
  content: string;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  style?: {
    color?: string;
    fontSize?: number;
    fontFamily?: string;
    opacity?: number;
    backgroundColor?: string;
    borderRadius?: number;
  };
  visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Settings {
  _id?: string;
  rtsp_url: string;
  video_quality: 'low' | 'medium' | 'high';
  auto_play: boolean;
  volume: number;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  message?: string;
}