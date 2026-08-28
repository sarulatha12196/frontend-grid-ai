import { apiClient, USE_MOCK_DATA } from './api';
import { Fault } from '../types';
import { mockFaults } from '../mock/mockData';

export const faultApi = {
  getFaults: async (): Promise<Fault[]> => {
    if (USE_MOCK_DATA) {
      return mockFaults;
    }
    const response = await apiClient.get('/faults');
    return response.data;
  },

  resolveFault: async (faultId: string): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { success: true, message: `Fault ${faultId} marked as resolved.` };
    }
    const response = await apiClient.post(`/faults/${faultId}/resolve`);
    return response.data;
  },
};
