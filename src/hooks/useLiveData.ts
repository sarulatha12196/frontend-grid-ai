import { useEffect, useState, useCallback } from 'react';
import { MonitoringData, ConnectionStatus } from '../types';
import { realtimeService } from '../services/realtimeService';
import { monitoringApi } from '../services/monitoringApi';

export function useLiveData(maxHistoryPoints = 30) {
  const [currentTelemetry, setCurrentTelemetry] = useState<MonitoringData | null>(null);
  const [history, setHistory] = useState<MonitoringData[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>('live');
  const [isPaused, setIsPaused] = useState(false);
  const [updateSpeedMs, setUpdateSpeedMs] = useState(3000);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    monitoringApi.getHistoricalStream(maxHistoryPoints).then((initialData) => {
      if (isMounted) {
        setHistory(initialData);
        if (initialData.length > 0) {
          setCurrentTelemetry(initialData[initialData.length - 1]);
        }
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [maxHistoryPoints]);

  useEffect(() => {
    const unsubStream = realtimeService.subscribe((data) => {
      setCurrentTelemetry(data);
      setHistory((prev) => {
        const updated = [...prev, data];
        return updated.slice(-maxHistoryPoints);
      });
    });

    const unsubStatus = realtimeService.subscribeStatus((s) => {
      setStatus(s);
    });

    return () => {
      unsubStream();
      unsubStatus();
    };
  }, [maxHistoryPoints]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      realtimeService.setPaused(next);
      return next;
    });
  }, []);

  const changeSpeed = useCallback((ms: number) => {
    setUpdateSpeedMs(ms);
    realtimeService.setIntervalMs(ms);
  }, []);

  const reconnect = useCallback(() => {
    realtimeService.reconnect();
  }, []);

  return {
    currentTelemetry,
    history,
    status,
    isPaused,
    updateSpeedMs,
    isLoading,
    togglePause,
    changeSpeed,
    reconnect,
  };
}
