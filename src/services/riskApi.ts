import { apiClient, USE_MOCK_DATA } from './api';
import { RiskAnalysis } from '../types';
import { mockRiskAnalysis } from '../mock/mockData';

export const riskApi = {
  getRiskAnalysis: async (): Promise<RiskAnalysis> => {
    if (USE_MOCK_DATA) {
      return mockRiskAnalysis;
    }
    const response = await apiClient.get('/risk');
    return response.data;
  },
};
