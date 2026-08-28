import axios from 'axios';

// Always read from process.env or import.meta.env
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
export const USE_SENSOR_BACKEND = !USE_MOCK_DATA && import.meta.env.VITE_USE_SENSOR_BACKEND !== 'false';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor for JWT token attachment if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('smart_grid_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.warn(`[API Error ${error.response.status}]:`, error.response.data);
    } else if (error.request) {
      console.warn('[API Network Error]: Backend server unreachable at', API_BASE_URL);
    }
    return Promise.reject(error);
  }
);
