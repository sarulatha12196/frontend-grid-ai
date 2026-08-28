import { apiClient, USE_MOCK_DATA } from './api';
import { WeatherData, WeatherForecast, WeatherAlert, WeatherImpact } from '../types';
import { mockWeatherData, mockWeatherForecast, mockWeatherAlerts, mockWeatherImpact } from '../mock/mockData';

export const weatherApi = {
  getCurrentWeather: async (): Promise<WeatherData> => {
    if (USE_MOCK_DATA) {
      return { ...mockWeatherData, lastUpdated: new Date().toLocaleTimeString() };
    }
    const response = await apiClient.get('/weather/current');
    return response.data;
  },

  getWeatherForecast: async (): Promise<WeatherForecast> => {
    if (USE_MOCK_DATA) {
      return mockWeatherForecast;
    }
    const response = await apiClient.get('/weather/forecast');
    return response.data;
  },

  getWeatherAlerts: async (): Promise<WeatherAlert[]> => {
    if (USE_MOCK_DATA) {
      return mockWeatherAlerts;
    }
    const response = await apiClient.get('/weather/alerts');
    return response.data;
  },

  getWeatherImpact: async (): Promise<WeatherImpact> => {
    if (USE_MOCK_DATA) {
      return mockWeatherImpact;
    }
    const response = await apiClient.get('/weather/impact');
    return response.data;
  },
};
