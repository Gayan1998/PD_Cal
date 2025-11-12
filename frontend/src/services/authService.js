/**
 * Auth Service
 * Purple Engineering - Pressure Drop Calculator
 */

import api from './api';

const authService = {
  /**
   * Login user
   */
  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login.php', {
        username,
        password,
      });
      
      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      // If there's an error response from the server, return it
      if (error.response?.data) {
        return error.response.data;
      }
      // Otherwise, throw the error to be handled by the caller
      throw error;
    }
  },

  /**
   * Validate token
   */
  validateToken: async () => {
    const response = await api.get('/auth/validate.php');
    return response.data;
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  /**
   * Get current user
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  /**
   * Check if user is admin
   */
  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && user.role === 'admin';
  },
};

export default authService;
