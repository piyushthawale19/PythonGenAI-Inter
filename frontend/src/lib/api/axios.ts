import axios from 'axios';
import { useAuthStore } from '../../store/authStore';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Ignore auth errors on login/register endpoints
      const isAuthRoute = error.config.url.includes('/login') || error.config.url.includes('/register');
      if (!isAuthRoute && typeof window !== 'undefined') {
        const authStore = useAuthStore.getState();
        authStore.logout();
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
