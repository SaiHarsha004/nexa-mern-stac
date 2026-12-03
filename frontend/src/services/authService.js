import { apiClient } from './apiClient';

export const authService = {
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  },
  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
  updateProfile: async (data) => {
    const response = await apiClient.put('/auth/me', data);
    return response.data;
  },
  toggleWishlist: async (productId) => {
    const response = await apiClient.post(`/auth/wishlist/${productId}`);
    return response.data;
  },
  getAllUsers: async () => {
    const response = await apiClient.get('/auth/users');
    return response.data;
  },
  forgotPassword: async (email) => {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },
  resetPassword: async (token, password) => {
    const response = await apiClient.put(`/auth/reset-password/${token}`, { password });
    return response.data;
  }
};
