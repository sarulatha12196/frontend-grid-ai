import { apiClient, USE_MOCK_DATA } from './api';
import { Report } from '../types';
import { mockReports } from '../mock/mockData';

export const reportApi = {
  getReports: async (): Promise<Report[]> => {
    if (USE_MOCK_DATA) {
      return mockReports;
    }
    const response = await apiClient.get('/reports');
    return response.data;
  },

  generateReport: async (category: string, dateRange: string, format: 'CSV' | 'PDF'): Promise<Report> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return {
        id: `REP-${Date.now().toString().slice(-6)}`,
        title: `${category} Performance Report`,
        category: category as Report['category'],
        dateRange,
        generatedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        format,
        summary: `Custom generated report analyzing ${category} across ${dateRange}.`,
        metricsCount: 42,
      };
    }
    const response = await apiClient.post('/reports/generate', { category, dateRange, format });
    return response.data;
  },
};
