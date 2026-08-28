import { apiClient, USE_MOCK_DATA, USE_SENSOR_BACKEND } from './api';
import { MonitoringData } from '../types';
import { mockMonitoringInitial } from '../mock/mockData';

export const monitoringApi = {
  getLiveTelemetry: async (): Promise<MonitoringData> => {
    if (USE_SENSOR_BACKEND) {
      try {
        const response = await apiClient.get('/dashboard');
        const data = response.data;
        if (!data || data.message === 'No sensor data available') {
          return mockMonitoringInitial;
        }
        return toMonitoringData(data);
      } catch (error) {
        console.warn('Live telemetry sensor backend error:', error);
        throw error;
      }
    }
    if (USE_MOCK_DATA) {
      const randomJitter = (Math.random() - 0.5) * 2;
      return {
        ...mockMonitoringInitial,
        voltageV: +(mockMonitoringInitial.voltageV + randomJitter * 0.5).toFixed(1),
        currentA: +(mockMonitoringInitial.currentA + randomJitter * 5).toFixed(1),
        frequencyHz: +(49.95 + Math.random() * 0.08).toFixed(2),
        activePowerMW: +(mockMonitoringInitial.activePowerMW + randomJitter * 2).toFixed(1),
        loadMW: +(mockMonitoringInitial.loadMW + randomJitter * 2).toFixed(1),
        timestamp: new Date().toLocaleTimeString(),
      };
    }
    const response = await apiClient.get('/monitoring/live');
    return response.data;
  },

  getHistoricalStream: async (points = 20): Promise<MonitoringData[]> => {
    if (USE_SENSOR_BACKEND) {
      try {
        const response = await apiClient.get('/sensor-history');
        if (response.data && Array.isArray(response.data.readings) && response.data.readings.length > 0) {
          return response.data.readings.slice(-points).map((reading: any) => ({
            ...toMonitoringData(reading),
            timestamp: reading.timestamp ? safeFormatTime(reading.timestamp) : new Date().toLocaleTimeString(),
          }));
        }
        return createFallbackHistory(points);
      } catch (error) {
        console.warn('Historical telemetry unavailable; using local fallback:', error);
        return createFallbackHistory(points);
      }
    }
    if (USE_MOCK_DATA) {
      const result: MonitoringData[] = [];
      const now = new Date();
      for (let i = points - 1; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 5000);
        const jitter = (Math.random() - 0.5) * 4;
        result.push({
          timestamp: time.toLocaleTimeString(),
          voltageV: +(401.2 + jitter * 0.4).toFixed(1),
          currentA: +(1215.4 + jitter * 4).toFixed(1),
          frequencyHz: +(49.95 + Math.random() * 0.08).toFixed(2),
          activePowerMW: +(842.5 + jitter * 2).toFixed(1),
          reactivePowerMVAR: +(124.6 + jitter * 0.5).toFixed(1),
          powerFactor: 0.96,
          loadMW: +(842.5 + jitter * 2).toFixed(1),
          loadPercentage: 67.4,
          energyConsumptionMWh: 18450.2,
          renewableGenerationMW: +(323.5 + jitter * 1.5).toFixed(1),
          transformerStatus: 'Normal',
          gridHealthScore: 94,
        });
      }
      return result;
    }
    const response = await apiClient.get(`/monitoring/history?points=${points}`);
    return response.data;
  },
};

function createFallbackHistory(points: number): MonitoringData[] {
  const now = Date.now();
  return Array.from({ length: points }, (_, index) => ({
    ...mockMonitoringInitial,
    timestamp: new Date(now - (points - index - 1) * 5000).toLocaleTimeString(),
  }));
}

function safeFormatTime(rawTimestamp: any): string {
  if (!rawTimestamp) return new Date().toLocaleTimeString();
  const parsed = new Date(rawTimestamp);
  if (isNaN(parsed.getTime())) return String(rawTimestamp);
  return parsed.toLocaleTimeString();
}

function toMonitoringData(data: any) {
  if (!data) return mockMonitoringInitial;
  const voltage = data.latest_voltage ?? data.voltage ?? 401.2;
  const current = data.latest_current ?? data.current ?? 1215.4;
  const power = data.latest_power ?? data.power ?? 842500000.0;
  const statusStr = typeof data.status === 'string' ? data.status : 'Normal';
  const timeStr = safeFormatTime(data.timestamp);
  const powerMW = +(power / 1000000).toFixed(1);

  return {
    timestamp: timeStr,
    voltageV: voltage,
    currentA: current,
    frequencyHz: 50,
    activePowerMW: powerMW,
    reactivePowerMVAR: 124.6,
    powerFactor: 0.96,
    loadMW: powerMW,
    loadPercentage: 67.4,
    energyConsumptionMWh: 18450.2,
    renewableGenerationMW: 323.5,
    transformerStatus: 'Normal' as const,
    gridHealthScore: statusStr.toUpperCase().startsWith('CRITICAL') ? 45 : statusStr.toUpperCase().startsWith('WARNING') ? 70 : 94,
  };
}

