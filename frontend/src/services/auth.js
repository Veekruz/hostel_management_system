import api from './api';
import { jwtDecode } from 'jwt-decode';

export const authService = {
  // 1. Log in and save tokens
  login: async (username, password) => {
    const response = await api.post('/users/auth/login/', { username, password });
    const { access, refresh } = response.data;

    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);

    return jwtDecode(access); // Returns { user_id, role, username, ... }
  },

  // 2. Clear tokens and logout
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/login';
  },

  // 3. Helper to get the current user's role anywhere in the app
  getCurrentUser: () => {
    const token = localStorage.getItem('access_token');
    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch (error) {
      return null;
    }
  },

  // 4. Quick check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  }
};

export default authService;