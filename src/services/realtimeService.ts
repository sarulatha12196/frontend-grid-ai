import { ConnectionStatus, MonitoringData } from '../types';
import { USE_MOCK_DATA } from './api';
import { monitoringApi } from './monitoringApi';

type ListenerCallback = (data: MonitoringData) => void;
type StatusCallback = (status: ConnectionStatus) => void;

class RealtimeService {
  private pollIntervalId: number | null = null;
  private listeners: Set<ListenerCallback> = new Set();
  private statusListeners: Set<StatusCallback> = new Set();
  private currentStatus: ConnectionStatus = 'offline';
  private updateIntervalMs = 3000;
  private isPaused = false;
  private consecutiveErrors = 0;

  public get status(): ConnectionStatus {
    return this.currentStatus;
  }

  public subscribe(callback: ListenerCallback): () => void {
    this.listeners.add(callback);

    if (this.listeners.size === 1) {
      this.startConnection();
    }

    return () => {
      this.listeners.delete(callback);

      if (this.listeners.size === 0) {
        this.stopConnection();
      }
    };
  }

  public subscribeStatus(callback: StatusCallback): () => void {
    this.statusListeners.add(callback);
    callback(this.currentStatus);

    return () => {
      this.statusListeners.delete(callback);
    };
  }

  private setStatus(status: ConnectionStatus) {
    if (this.currentStatus !== status) {
      this.currentStatus = status;
      this.statusListeners.forEach((fn) => fn(status));
    }
  }

  public setPaused(paused: boolean) {
    this.isPaused = paused;
  }

  public setIntervalMs(ms: number) {
    this.updateIntervalMs = Math.max(1000, ms);

    if (this.pollIntervalId !== null) {
      this.stopPolling();
      this.startPolling();
    }
  }

  public reconnect() {
    this.stopConnection();
    this.startConnection();
  }

  private startConnection() {
    this.setStatus('reconnecting');
    this.consecutiveErrors = 0;
    this.startPolling();
  }

  private startPolling() {
    this.stopPolling();

    // Trigger immediate poll so status becomes 'live' without 3s delay
    this.fetchTelemetry();

    this.pollIntervalId = window.setInterval(() => {
      this.fetchTelemetry();
    }, this.updateIntervalMs);
  }

  private async fetchTelemetry() {
    if (this.isPaused) return;

    try {
      const data = await monitoringApi.getLiveTelemetry();
      this.notify(data);
      this.consecutiveErrors = 0;
      this.setStatus('live');
    } catch (err) {
      this.consecutiveErrors++;
      console.warn(`Polling attempt ${this.consecutiveErrors} error:`, err);
      if (this.consecutiveErrors >= 3) {
        this.setStatus('offline');
      } else {
        this.setStatus('reconnecting');
      }
    }
  }

  private stopPolling() {
    if (this.pollIntervalId !== null) {
      clearInterval(this.pollIntervalId);
      this.pollIntervalId = null;
    }
  }

  private stopConnection() {
    this.stopPolling();
    this.setStatus('offline');
  }

  private notify(data: MonitoringData) {
    this.listeners.forEach((callback) => callback(data));
  }
}

export const realtimeService = new RealtimeService();
