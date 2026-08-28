import React, { createContext, useContext, useEffect, useState } from 'react';
import { GridData, ConnectionStatus, MonitoringData, WeatherData } from '../types';
import { initialMockGrid, mockMonitoringInitial, mockWeatherData } from '../mock/mockData';
import { realtimeService } from '../services/realtimeService';
import { gridApi } from '../services/gridApi';
import { weatherApi } from '../services/weatherApi';

interface GridDataContextType {
  grid: GridData;
  monitoring: MonitoringData;
  weather: WeatherData;
  connectionStatus: ConnectionStatus;
  lastUpdated: string;
  isMockMode: boolean;
  refreshGridData: () => Promise<void>;
  reconnectStream: () => void;
}

const GridDataContext = createContext<GridDataContextType | undefined>(undefined);

export const GridDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [grid, setGrid] = useState<GridData>(initialMockGrid);
  const [monitoring, setMonitoring] = useState<MonitoringData>(mockMonitoringInitial);
  const [weather, setWeather] = useState<WeatherData>(mockWeatherData);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('live');
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());
  const isMockMode = import.meta.env.VITE_USE_MOCK_DATA === 'true' || import.meta.env.VITE_USE_MOCK_DATA === undefined;

  const refreshGridData = async () => {
    try {
      const [gridRes, weatherRes] = await Promise.all([
        gridApi.getOverview(),
        weatherApi.getCurrentWeather(),
      ]);
      setGrid(gridRes);
      setWeather(weatherRes);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.warn('Failed to refresh grid context:', err);
    }
  };

  useEffect(() => {
    refreshGridData();

    // Subscribe to live telemetry stream
    const unsubscribeStream = realtimeService.subscribe((data) => {
      setMonitoring(data);
      setLastUpdated(data.timestamp);
      // Sync grid demand and health with live telemetry
      setGrid((prev) => ({
        ...prev,
        currentDemandMW: data.activePowerMW,
        healthScore: data.gridHealthScore,
        voltageKV: +(data.voltageV).toFixed(1),
        frequencyHz: data.frequencyHz,
        lastUpdated: data.timestamp,
      }));
    });

    const unsubscribeStatus = realtimeService.subscribeStatus((status) => {
      setConnectionStatus(status);
    });

    return () => {
      unsubscribeStream();
      unsubscribeStatus();
    };
  }, []);

  const reconnectStream = () => {
    realtimeService.reconnect();
  };

  return (
    <GridDataContext.Provider
      value={{
        grid,
        monitoring,
        weather,
        connectionStatus,
        lastUpdated,
        isMockMode,
        refreshGridData,
        reconnectStream,
      }}
    >
      {children}
    </GridDataContext.Provider>
  );
};

export const useGridData = (): GridDataContextType => {
  const context = useContext(GridDataContext);
  if (!context) {
    throw new Error('useGridData must be used within a GridDataProvider');
  }
  return context;
};
