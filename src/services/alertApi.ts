import { apiClient, USE_MOCK_DATA } from './api';
import { Alert } from '../types';
import { mockAlerts } from '../mock/mockData';

export const alertApi = {
  getAlerts: async (): Promise<Alert[]> => {
    if (USE_MOCK_DATA) {
      return mockAlerts;
    }
    const response = await apiClient.get('/alerts');
    return response.data;
  },

  acknowledgeAlert: async (alertId: string): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return { success: true, message: `Alert ${alertId} acknowledged.` };
    }
    const response = await apiClient.post(`/alerts/${alertId}/acknowledge`);
    return response.data;
  },

  resolveAlert: async (alertId: string): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return { success: true, message: `Alert ${alertId} marked as resolved.` };
    }
    const response = await apiClient.post(`/alerts/${alertId}/resolve`);
    return response.data;
  },
};
