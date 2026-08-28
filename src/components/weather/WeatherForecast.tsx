import React, { useState } from 'react';
import { WeatherForecast as WeatherForecastType } from '../../types';
import { CloudSun, CloudRain, Sun, Zap, Wind } from 'lucide-react';

interface WeatherForecastProps {
  forecast: WeatherForecastType;
}

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecast }) => {
  const [tab, setTab] = useState<'hourly' | '7day'>('hourly');

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <CloudSun className="w-5 h-5 text-amber-400" />
            Weather Forecast Model
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Short-term & 7-day meteorology predictions</p>
        </div>

        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setTab('hourly')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
              tab === 'hourly' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Hourly (24H)
          </button>
          <button
            onClick={() => setTab('7day')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
              tab === '7day' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            7-Day Forecast
          </button>
        </div>
      </div>

      {tab === 'hourly' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {forecast.hourly.map((h, i) => (
            <div key={i} className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl text-center flex flex-col items-center">
              <span className="text-xs text-slate-400 font-medium mb-2">{h.time}</span>
              <CloudSun className="w-6 h-6 text-amber-400 my-1" />
              <span className="text-sm font-bold text-white my-1">{h.temp}°C</span>
              <span className="text-[10px] text-cyan-400 flex items-center gap-1">
                <CloudRain className="w-3 h-3" /> {h.rainProbability}%
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {forecast.daily.map((d, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl text-xs">
              <span className="font-bold text-white w-20">{d.day}</span>
              <div className="flex items-center gap-2 w-32">
                <CloudSun className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300 truncate">{d.condition}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 flex items-center gap-1">
                  <CloudRain className="w-3 h-3" /> {d.rainProbability}%
                </span>
                <span className="text-teal-400 flex items-center gap-1">
                  <Wind className="w-3 h-3" /> {d.windSpeed} km/h
                </span>
              </div>
              <div className="font-bold text-white text-right w-20">
                <span className="text-amber-400">{d.highTemp}°</span> / <span className="text-slate-400">{d.lowTemp}°</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
