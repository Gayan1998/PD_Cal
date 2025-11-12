/**
 * API Service
 * Purple Engineering - Pressure Drop Calculator
 */

import axios from 'axios';

const resolveDefaultBaseUrl = () => {
  if (typeof window !== 'undefined') {
    const { origin } = window.location;
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return 'http://localhost/PD%20Cal/backend/api';
    }
    return `${origin}/backend/api`;
  }
  return 'https://cal.prpl.com.au/backend/api';
};

const API_BASE_URL = process.env.REACT_APP_API_URL || resolveDefaultBaseUrl();

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect on 401 if it's not the login endpoint
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;
