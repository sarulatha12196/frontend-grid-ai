import React from 'react';
import { WeatherData } from '../../types';
import { CloudSun, Thermometer, Wind, Droplets, Gauge, Eye, CloudRain, AlertTriangle } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface CurrentWeatherCardProps {
  weather: WeatherData;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ weather }) => {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-lg shadow-amber-500/10">
            <CloudSun className="w-10 h-10 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-white tracking-tight">{weather.temperatureC}°C</h2>
              <StatusBadge status={weather.weatherRiskLevel} size="md" />
            </div>
            <p className="text-slate-300 font-semibold text-sm mt-0.5">{weather.condition}</p>
            <p className="text-slate-400 text-xs">Feels like {weather.feelsLikeC}°C • Updated {weather.lastUpdated}</p>
          </div>
        </div>

        {/* Rain & Wind Quick Highlights */}
        <div className="flex items-center gap-4 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center gap-2">
            <CloudRain className="w-5 h-5 text-cyan-400" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Rain Prob</p>
              <p className="text-sm font-bold text-white">{weather.rainProbabilityPercent}%</p>
            </div>
          </div>
          <div className="w-px h-8 bg-slate-800"></div>
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-teal-400" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Wind Speed</p>
              <p className="text-sm font-bold text-white">{weather.windSpeedKmh} km/h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Weather Telemetry Parameters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-6 text-xs">
        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <Droplets className="w-4 h-4 text-blue-400 shrink-0" />
          <div>
            <span className="text-slate-400">Humidity</span>
            <p className="font-bold text-white text-sm">{weather.humidityPercent}%</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <Wind className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <span className="text-slate-400">Wind Direction</span>
            <p className="font-bold text-white text-sm">{weather.windDirection}</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <CloudRain className="w-4 h-4 text-indigo-400 shrink-0" />
          <div>
            <span className="text-slate-400">Rainfall</span>
            <p className="font-bold text-white text-sm">{weather.rainfallMm} mm</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <CloudSun className="w-4 h-4 text-sky-400 shrink-0" />
          <div>
            <span className="text-slate-400">Cloud Coverage</span>
            <p className="font-bold text-white text-sm">{weather.cloudCoveragePercent}%</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <Gauge className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <span className="text-slate-400">Pressure</span>
            <p className="font-bold text-white text-sm">{weather.pressureHpa} hPa</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-center gap-3">
          <Eye className="w-4 h-4 text-teal-400 shrink-0" />
          <div>
            <span className="text-slate-400">Visibility</span>
            <p className="font-bold text-white text-sm">{weather.visibilityKm} km</p>
          </div>
        </div>
      </div>
    </div>
  );
};
