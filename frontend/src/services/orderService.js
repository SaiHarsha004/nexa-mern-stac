import { apiClient } from './apiClient';

export const orderService = {
  createOrder: async (orderData) => {
    const response = await apiClient.post('/orders', orderData);
    return response.data;
  },
  getMyOrders: async () => {
    const response = await apiClient.get('/orders/myorders');
    return response.data;
  },
  getOrderById: async (id) => {
    const response = await apiClient.get(`/orders/${id}`);
    return response.data;
  },
  getAllOrders: async () => {
    const response = await apiClient.get('/orders');
    return response.data;
  },
  updateOrderStatus: async (id, status) => {
    const response = await apiClient.put(`/orders/${id}/status`, { status });
    return response.data;
  },
  getDashboardStats: async () => {
    const response = await apiClient.get('/orders/stats');
    return response.data;
  },
};
