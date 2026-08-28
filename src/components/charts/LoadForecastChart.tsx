import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { ForecastDataPoint } from '../../types';

interface LoadForecastChartProps {
  data: ForecastDataPoint[];
  title?: string;
  onHorizonChange?: (horizon: '24h' | '7d' | '30d') => void;
}

export const LoadForecastChart: React.FC<LoadForecastChartProps> = ({
  data,
  title = 'AI Load Forecast (MW)',
  onHorizonChange,
}) => {
  const [timeHorizon, setTimeHorizon] = useState<'24h' | '7d' | '30d'>('24h');

  const handleHorizonClick = (horizon: '24h' | '7d' | '30d') => {
    setTimeHorizon(horizon);
    if (onHorizonChange) onHorizonChange(horizon);
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            {title}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Historical load vs AI predicted demand curve</p>
        </div>

        {/* Time Horizon Filter */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 self-start sm:self-auto">
          {(['24h', '7d', '30d'] as const).map((h) => (
            <button
              key={h}
              onClick={() => handleHorizonClick(h)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                timeHorizon === h
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {h.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorHist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit=" MW" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#f8fafc',
                fontSize: '12px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Area
              type="monotone"
              dataKey="historicalLoadMW"
              name="Historical Load (MW)"
              stroke="#38bdf8"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorHist)"
            />
            <Area
              type="monotone"
              dataKey="predictedLoadMW"
              name="AI Predicted Load (MW)"
              stroke="#a855f7"
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#colorPred)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
