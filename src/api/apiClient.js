import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:7154/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adjuntar JWT en cada request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('chicaiza_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores globales (ej. 401 Unauthorized)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Limpiamos el store en caso de 401
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default apiClient;
