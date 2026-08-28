import { apiClient, USE_MOCK_DATA } from './api';
import { RenewableData, RenewableFormData } from '../types';
import { mockRenewableData } from '../mock/mockData';

export const renewableApi = {
  getRenewableData: async (): Promise<RenewableData> => {
    if (USE_MOCK_DATA) {
      return mockRenewableData;
    }
    const response = await apiClient.get('/renewable');
    return response.data;
  },

  submitRenewableData: async (data: RenewableFormData): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { success: true, message: 'Renewable telemetry updated successfully.' };
    }
    const response = await apiClient.post('/renewable/data', data);
    return response.data;
  },
};
