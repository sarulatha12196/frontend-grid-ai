import { apiClient, USE_MOCK_DATA } from './api';
import { EnergyData } from '../types';
import { mockEnergyData } from '../mock/mockData';

export const energyApi = {
  getConsumption: async (timeframe: 'hourly' | 'daily' | 'weekly' | 'monthly' = 'daily'): Promise<EnergyData> => {
    if (USE_MOCK_DATA) {
      return { ...mockEnergyData, timestamp: new Date().toLocaleTimeString() };
    }
    const response = await apiClient.get(`/energy/consumption?timeframe=${timeframe}`);
    return response.data;
  },

  getConsumptionByDateRange: async (startDate: string, endDate: string): Promise<EnergyData> => {
    if (USE_MOCK_DATA) {
      return { ...mockEnergyData, timestamp: new Date().toLocaleTimeString() };
    }
    const response = await apiClient.get(`/energy/consumption/range?start=${startDate}&end=${endDate}`);
    return response.data;
  },
};
