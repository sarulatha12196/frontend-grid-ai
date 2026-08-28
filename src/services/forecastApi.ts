import { apiClient, USE_MOCK_DATA } from './api';
import { ForecastData } from '../types';
import { mockForecastData } from '../mock/mockData';

export const forecastApi = {
  getForecast: async (horizon: '24h' | '7d' | '30d' = '24h'): Promise<ForecastData> => {
    if (USE_MOCK_DATA) {
      return {
        ...mockForecastData,
        forecastTimeHorizon: horizon,
        timestamp: new Date().toLocaleTimeString(),
      };
    }
    const response = await apiClient.get(`/load/forecast?horizon=${horizon}`);
    return response.data;
  },
};
