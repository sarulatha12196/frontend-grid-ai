import React from 'react';
import { useLiveData } from '../hooks/useLiveData';
import { StatusBadge } from '../components/common/StatusBadge';
import { ErrorState } from '../components/common/ErrorState';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Radio, Play, Pause, RefreshCw, Zap, Activity, Clock, ShieldCheck } from 'lucide-react';

export const LiveMonitoring: React.FC = () => {
  const {
    currentTelemetry,
    history,
    status,
    isPaused,
    updateSpeedMs,
    isLoading,
    togglePause,
    changeSpeed,
    reconnect,
  } = useLiveData(25);

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Live Stream Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <Radio className="w-4 h-4 animate-pulse text-cyan-400" />
              High-Frequency Live Telemetry
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Last Updated: {currentTelemetry?.timestamp || 'Waiting...'}
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight mt-2">
            Real-Time Grid Telemetry Center
          </h1>
          <p className="text-slate-400 text-xs lg:text-sm mt-0.5">
            Streaming via {status === 'live' ? 'WebSocket / SSE Stream' : 'Polling Fallback'}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Pause / Resume */}
          <button
            onClick={togglePause}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              isPaused
                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            {isPaused ? 'Resume Stream' : 'Pause Stream'}
          </button>

          {/* Speed Selector */}
          <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800 text-xs">
            {[1000, 3000, 5000].map((ms) => (
              <button
                key={ms}
                onClick={() => changeSpeed(ms)}
                className={`px-2.5 py-1 font-semibold rounded-lg transition-colors ${
                  updateSpeedMs === ms
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {ms / 1000}s
              </button>
            ))}
          </div>

          {/* Reconnect */}
          <button
            onClick={reconnect}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            title="Force reconnect WebSocket/SSE stream"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Connection Status Notice */}
      {status === 'offline' && (
        <ErrorState
          title="Waiting for backend connection..."
          message="The live telemetry server is unavailable. Real-time client will retry automatically."
          onRetry={reconnect}
          isBackendUnavailable={true}
        />
      )}

      {/* Real-time Telemetry Grid */}
      {currentTelemetry && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Bus Voltage</span>
            <p className="text-2xl font-black text-cyan-400 mt-1">{currentTelemetry.voltageV} V</p>
            <span className="text-[10px] text-slate-500">Nominal 400V</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Line Current</span>
            <p className="text-2xl font-black text-white mt-1">{currentTelemetry.currentA} A</p>
            <span className="text-[10px] text-slate-500">Amperage phase A</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Frequency</span>
            <p className="text-2xl font-black text-amber-400 mt-1">{currentTelemetry.frequencyHz} Hz</p>
            <span className="text-[10px] text-slate-500">Target 50.00 Hz</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Active Power</span>
            <p className="text-2xl font-black text-emerald-400 mt-1">{currentTelemetry.activePowerMW} MW</p>
            <span className="text-[10px] text-slate-500">Real power output</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Power Factor</span>
            <p className="text-2xl font-black text-blue-400 mt-1">{currentTelemetry.powerFactor}</p>
            <span className="text-[10px] text-emerald-400">High efficiency</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Grid Health</span>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-2xl font-black text-emerald-400">{currentTelemetry.gridHealthScore}%</p>
              <StatusBadge status={currentTelemetry.transformerStatus} size="sm" />
            </div>
            <span className="text-[10px] text-slate-500">Live telemetry state</span>
          </div>
        </div>
      )}

      {/* Live Stream Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Power & Load Stream Chart */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            Live Active Power & Demand Stream (MW)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="timestamp" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit=" MW" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                <Line type="monotone" dataKey="activePowerMW" name="Active Power (MW)" stroke="#38bdf8" strokeWidth={2} isAnimationActive={false} dot={false} />
                <Line type="monotone" dataKey="loadMW" name="Load Demand (MW)" stroke="#a855f7" strokeWidth={2} strokeDasharray="3 3" isAnimationActive={false} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Voltage Stability Stream Chart */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Live Voltage Fluctuation Stream (V)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="timestamp" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[395, 405]} tickLine={false} unit=" V" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                <Line type="monotone" dataKey="voltageV" name="Voltage (V)" stroke="#10b981" strokeWidth={2} isAnimationActive={false} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
