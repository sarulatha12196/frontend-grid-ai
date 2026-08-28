import React from 'react';
import { WeatherData } from '../../types';
import { ShieldAlert, Thermometer, Wind, CloudRain } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface WeatherMetricsProps {
  weather: WeatherData;
}

export const WeatherMetrics: React.FC<WeatherMetricsProps> = ({ weather }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Weather Risk Index</span>
          <div className="mt-1 flex items-center gap-2">
            <StatusBadge status={weather.weatherRiskLevel} size="md" />
          </div>
        </div>
        <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/30">
          <ShieldAlert className="w-5 h-5" />
        </div>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Cooling Load Thermal Index</span>
          <p className="text-xl font-bold text-white mt-1">+85.4 MW</p>
          <span className="text-[10px] text-amber-400">High ambient heat factor</span>
        </div>
        <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/30">
          <Thermometer className="w-5 h-5" />
        </div>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Wind Turbines Factor</span>
          <p className="text-xl font-bold text-white mt-1">78.0%</p>
          <span className="text-[10px] text-emerald-400">Optimal 24.5 km/h gusts</span>
        </div>
        <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl border border-teal-500/30">
          <Wind className="w-5 h-5" />
        </div>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Precipitation Outage Risk</span>
          <p className="text-xl font-bold text-white mt-1">Low (6.2%)</p>
          <span className="text-[10px] text-slate-400">0.0 mm rainfall</span>
        </div>
        <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/30">
          <CloudRain className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
