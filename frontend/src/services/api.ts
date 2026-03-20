import axios from 'axios';
import mockData from '../mocks/news.json';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Since backend might not be ready, mock the API responses for the main app
export const getNews = async () => {
  try {
    // If backend isn't ready, simulated delay and return mock data
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { data: mockData };

    /* 
    const response = await api.get('/news');
    return response.data;
    */
  } catch (error) {
    console.error('Failed to fetch news', error);
    throw error;
  }
};

export const login = async (credentials: any) => {
  try {
    // Mock login
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { data: { token: 'mock-jwt-token-xyz', user: { name: 'Demo User', email: credentials.email } } };
  } catch (error) {
    throw error;
  }
};

export const register = async (userData: any) => {
  try {
    // Mock signup
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { data: { token: 'mock-jwt-token-xyz', user: { name: userData.name, email: userData.email } } };
  } catch (error) {
    throw error;
  }
};

export default api;
