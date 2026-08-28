import { apiClient, USE_MOCK_DATA } from './api';
import { Recommendation } from '../types';
import { mockRecommendations } from '../mock/mockData';

export const recommendationApi = {
  getRecommendations: async (): Promise<Recommendation[]> => {
    if (USE_MOCK_DATA) {
      return mockRecommendations;
    }
    const response = await apiClient.get('/recommendations');
    return response.data;
  },

  applyRecommendation: async (id: string): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { success: true, message: `AI Recommendation ${id} executed successfully.` };
    }
    const response = await apiClient.post(`/recommendations/${id}/apply`);
    return response.data;
  },

  dismissRecommendation: async (id: string): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return { success: true, message: `Recommendation ${id} dismissed.` };
    }
    const response = await apiClient.post(`/recommendations/${id}/dismiss`);
    return response.data;
  },
};
