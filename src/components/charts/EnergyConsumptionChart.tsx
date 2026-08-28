import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface EnergyConsumptionChartProps {
  hourlyData: Array<{ hour: string; consumption: number; load: number }>;
  dailyData: Array<{ date: string; consumption: number; peak: number }>;
  monthlyData: Array<{ month: string; consumption: number }>;
}

export const EnergyConsumptionChart: React.FC<EnergyConsumptionChartProps> = ({
  hourlyData,
  dailyData,
  monthlyData,
}) => {
  const [mode, setMode] = useState<'hourly' | 'daily' | 'monthly'>('daily');

  const getData = () => {
    if (mode === 'hourly') {
      return hourlyData.map((d) => ({ key: d.hour, Consumption: d.consumption, Load: d.load }));
    }
    if (mode === 'daily') {
      return dailyData.map((d) => ({ key: d.date, Consumption: d.consumption, Peak: d.peak }));
    }
    return monthlyData.map((d) => ({ key: d.month, Consumption: d.consumption }));
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            Energy Consumption Chart
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Aggregated MWh energy distribution volume</p>
        </div>

        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 self-start sm:self-auto">
          {(['hourly', 'daily', 'monthly'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                mode === m
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={getData()} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="key" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#f8fafc',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar dataKey="Consumption" fill="#10b981" radius={[4, 4, 0, 0]} name="Consumption (MWh)" />
            {mode !== 'monthly' && (
              <Bar dataKey={mode === 'hourly' ? 'Load' : 'Peak'} fill="#06b6d4" radius={[4, 4, 0, 0]} name={mode === 'hourly' ? 'Load (MW)' : 'Peak Demand'} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
