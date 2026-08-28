import { apiClient, USE_MOCK_DATA, USE_SENSOR_BACKEND } from './api';
import { GridData, Substation, Transformer, GridFormData, TransformerFormData } from '../types';
import { initialMockGrid, mockSubstations, mockTransformers } from '../mock/mockData';

export const gridApi = {
  getOverview: async (): Promise<GridData> => {
    if (USE_SENSOR_BACKEND) {
      try {
        const response = await apiClient.get('/dashboard');
        const data = response.data;
        if (!data || !data.latest_voltage) return initialMockGrid;
        const currentDemandMW = +(data.latest_power / 1000000).toFixed(1);
        let timeStr = new Date().toLocaleTimeString();
        if (data.timestamp) {
          const p = new Date(data.timestamp);
          if (!isNaN(p.getTime())) {
            timeStr = p.toLocaleTimeString();
          }
        }
        const statusStr = String(data.status || 'Healthy').toUpperCase();
        const gridStatus = statusStr.startsWith('CRITICAL') ? 'Critical' : statusStr.startsWith('WARNING') ? 'Warning' : 'Healthy';
        const healthScore = statusStr.startsWith('CRITICAL') ? 45 : statusStr.startsWith('WARNING') ? 70 : 94;
        return {
          ...initialMockGrid,
          healthScore,
          status: gridStatus,
          currentDemandMW,
          availableCapacityMW: +(initialMockGrid.capacityMW - currentDemandMW).toFixed(1),
          voltageKV: +(data.latest_voltage / 1000).toFixed(1),
          activePowerMW: currentDemandMW,
          lastUpdated: timeStr,
        };

      } catch (err) {
        console.warn('getOverview error, using fallback grid:', err);
        return initialMockGrid;
      }
    }
    if (USE_MOCK_DATA) {
      return { ...initialMockGrid, lastUpdated: new Date().toLocaleTimeString() };
    }
    const response = await apiClient.get('/grid/overview');
    return response.data;
  },

  getStatus: async (): Promise<{ healthScore: number; status: string; activeFaults: number }> => {
    if (USE_MOCK_DATA) {
      return {
        healthScore: initialMockGrid.healthScore,
        status: initialMockGrid.status,
        activeFaults: initialMockGrid.activeFaultsCount,
      };
    }
    const response = await apiClient.get('/grid/status');
    return response.data;
  },

  getSubstations: async (): Promise<Substation[]> => {
    if (USE_MOCK_DATA) {
      return mockSubstations;
    }
    const response = await apiClient.get('/grid/substations');
    return response.data;
  },

  getTransformers: async (): Promise<Transformer[]> => {
    if (USE_MOCK_DATA) {
      return mockTransformers.map(t => ({ ...t, timestamp: new Date().toLocaleTimeString() }));
    }
    const response = await apiClient.get('/grid/transformers');
    return response.data;
  },

  submitGridData: async (data: GridFormData): Promise<{ success: boolean; message: string }> => {
    if (USE_SENSOR_BACKEND) {
      await apiClient.post('/sensor-data', {
        voltage: data.voltageKV,
        current: data.currentA,
        power: data.activePowerMW,
      });
      return { success: true, message: 'Grid sensor data recorded by the backend.' };
    }
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { success: true, message: `Grid data for ${data.gridId} submitted successfully.` };
    }
    const response = await apiClient.post('/grid/data', data);
    return response.data;
  },

  submitTransformerData: async (data: TransformerFormData): Promise<{ success: boolean; message: string }> => {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { success: true, message: `Transformer ${data.transformerId} telemetry recorded successfully.` };
    }
    const response = await apiClient.post('/transformer/data', data);
    return response.data;
  },
};
