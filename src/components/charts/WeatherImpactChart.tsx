import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface WeatherImpactChartProps {
  data?: Array<{ time: string; tempC: number; loadMW: number }>;
}

export const WeatherImpactChart: React.FC<WeatherImpactChartProps> = ({
  data = [
    { time: '06:00', tempC: 22, loadMW: 580 },
    { time: '09:00', tempC: 27, loadMW: 790 },
    { time: '12:00', tempC: 33, loadMW: 920 },
    { time: '15:00', tempC: 36, loadMW: 965 },
    { time: '18:00', tempC: 32, loadMW: 985 },
    { time: '21:00', tempC: 28, loadMW: 840 },
  ],
}) => {
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            Weather Impact on Grid Load Correlation
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Correlation between ambient temperature (°C) and electric load demand (MW)</p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis yAxisId="left" stroke="#38bdf8" fontSize={11} tickLine={false} unit=" MW" />
            <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" fontSize={11} tickLine={false} domain={[15, 45]} unit="°C" />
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
            <Bar yAxisId="left" dataKey="loadMW" name="Grid Load Demand (MW)" fill="#0284c7" radius={[4, 4, 0, 0]} opacity={0.8} />
            <Line yAxisId="right" type="monotone" dataKey="tempC" name="Ambient Temperature (°C)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
