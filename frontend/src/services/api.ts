import { Overlay, Settings, ApiResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Overlay API methods
  async getOverlays(): Promise<ApiResponse<Overlay[]>> {
    return this.request<Overlay[]>('/api/overlays');
  }

  async getOverlay(id: string): Promise<ApiResponse<Overlay>> {
    return this.request<Overlay>(`/api/overlays/${id}`);
  }

  async createOverlay(overlay: Omit<Overlay, '_id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Overlay>> {
    return this.request<Overlay>('/api/overlays', {
      method: 'POST',
      body: JSON.stringify(overlay),
    });
  }

  async updateOverlay(id: string, overlay: Partial<Overlay>): Promise<ApiResponse<Overlay>> {
    return this.request<Overlay>(`/api/overlays/${id}`, {
      method: 'PUT',
      body: JSON.stringify(overlay),
    });
  }

  async deleteOverlay(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/api/overlays/${id}`, {
      method: 'DELETE',
    });
  }

  // Settings API methods
  async getSettings(): Promise<ApiResponse<Settings>> {
    return this.request<Settings>('/api/settings');
  }

  async saveSettings(settings: Settings): Promise<ApiResponse<Settings>> {
    return this.request<Settings>('/api/settings', {
      method: 'POST',
      body: JSON.stringify(settings),
    });
  }

  // Stream validation
  async validateStream(rtspUrl: string): Promise<ApiResponse<{ message: string; url: string }>> {
    return this.request<{ message: string; url: string }>('/api/validate-stream', {
      method: 'POST',
      body: JSON.stringify({ rtsp_url: rtspUrl }),
    });
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; database: string }>> {
    return this.request<{ status: string; database: string }>('/api/health');
  }
}

// Create and export singleton instance
const apiService = new ApiService();

// Export individual methods for easier imports
export const getOverlays = () => apiService.getOverlays();
export const getOverlay = (id: string) => apiService.getOverlay(id);
export const createOverlay = (overlay: Omit<Overlay, '_id' | 'created_at' | 'updated_at'>) => apiService.createOverlay(overlay);
export const updateOverlay = (id: string, overlay: Partial<Overlay>) => apiService.updateOverlay(id, overlay);
export const deleteOverlay = (id: string) => apiService.deleteOverlay(id);
export const getSettings = () => apiService.getSettings();
export const saveSettings = (settings: Settings) => apiService.saveSettings(settings);
export const validateStream = (rtspUrl: string) => apiService.validateStream(rtspUrl);
export const healthCheck = () => apiService.healthCheck();

export default apiService;