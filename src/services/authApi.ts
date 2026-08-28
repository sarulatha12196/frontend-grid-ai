import { apiClient, USE_MOCK_DATA } from './api';
import { User } from '../types';
import { initialMockUser } from '../mock/mockData';

export const authApi = {
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return {
        user: { ...initialMockUser, email },
        token: 'mock_jwt_token_smart_grid_2026',
      };
    }
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (name: string, email: string, password: string, role: string): Promise<{ user: User; token: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      return {
        user: { id: `usr_${Date.now()}`, name, email, role: role as User['role'] },
        token: 'mock_jwt_token_smart_grid_2026',
      };
    }
    const response = await apiClient.post('/auth/register', { name, email, password, role });
    return response.data;
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { message: `Password reset instructions sent to ${email}` };
    }
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { message: 'Password successfully updated' };
    }
    const response = await apiClient.post('/auth/reset-password', { token, newPassword });
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    if (USE_MOCK_DATA) {
      return initialMockUser;
    }
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
};
