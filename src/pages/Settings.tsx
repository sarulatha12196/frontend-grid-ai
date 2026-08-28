import React, { useState } from 'react';
import { useToast } from '../hooks/useToast';
import { Settings as SettingsIcon, Save, Server, Sliders, Shield } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { addToast } = useToast();

  const [apiUrl, setApiUrl] = useState<string>(
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
  );
  const [wsUrl, setWsUrl] = useState<string>(
    import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws'
  );
  const [useMock, setUseMock] = useState<boolean>(
    import.meta.env.VITE_USE_MOCK_DATA === 'true' || import.meta.env.VITE_USE_MOCK_DATA === undefined
  );

  const [voltageThreshold, setVoltageThreshold] = useState<number>(420);
  const [freqMin, setFreqMin] = useState<number>(49.5);
  const [freqMax, setFreqMax] = useState<number>(50.5);
  const [tempMax, setTempMax] = useState<number>(85);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast(
      'success',
      'Settings Updated',
      'Configuration parameters updated. Change VITE_API_BASE_URL or VITE_USE_MOCK_DATA in .env for hard restarts.'
    );
  };

  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-cyan-400" />
          System Settings & Backend Configuration
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Configure API endpoints, mock data mode, real-time socket protocols, and grid threshold limits
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Backend Connection Settings */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 lg:p-8 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center gap-3">
            <Server className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Backend Integration Settings</h3>
          </div>

          <div className="space-y-4 text-xs">
            {/* Mock Data Toggle */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-white text-sm">Use Mock Data Mode</p>
                <p className="text-slate-400 mt-0.5">
                  When enabled, uses realistic Smart Grid demo data. Disable when backend REST APIs are connected.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={useMock}
                  onChange={(e) => setUseMock(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
              </label>
            </div>

            {/* REST API URL */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">VITE_API_BASE_URL</label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Development: <code className="text-cyan-400">http://localhost:8000</code> | Production: <code className="text-cyan-400">https://your-backend-domain.com</code>
              </p>
            </div>

            {/* WebSocket URL */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">VITE_WS_URL (WebSocket Stream)</label>
              <input
                type="text"
                value={wsUrl}
                onChange={(e) => setWsUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Threshold Limits */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 lg:p-8 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center gap-3">
            <Sliders className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Grid Operating Threshold Limits</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Max Bus Voltage Threshold (V)</label>
              <input
                type="number"
                value={voltageThreshold}
                onChange={(e) => setVoltageThreshold(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Max Transformer Winding Temp (°C)</label>
              <input
                type="number"
                value={tempMax}
                onChange={(e) => setTempMax(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Min Frequency Limit (Hz)</label>
              <input
                type="number"
                step="0.1"
                value={freqMin}
                onChange={(e) => setFreqMin(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1.5">Max Frequency Limit (Hz)</label>
              <input
                type="number"
                step="0.1"
                value={freqMax}
                onChange={(e) => setFreqMax(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: CORS Note for Separate Backend Developer */}
        <div className="bg-slate-950/80 border border-cyan-500/30 rounded-3xl p-6 text-xs text-slate-300 space-y-2">
          <p className="font-bold text-cyan-400 text-sm flex items-center gap-2">
            <Shield className="w-4 h-4" /> CORS Configuration Guide for Backend Developers
          </p>
          <p>
            When connecting a separately developed backend server, ensure CORS headers permit requests from:
          </p>
          <ul className="list-disc list-inside text-slate-400 font-mono space-y-1">
            <li>Development: <code className="text-slate-200">http://localhost:5173</code></li>
            <li>Production: <code className="text-slate-200">https://your-frontend-domain.com</code></li>
          </ul>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
