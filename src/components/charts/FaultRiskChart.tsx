import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

interface FaultRiskChartProps {
  data?: Array<{ time: string; probability: number; threshold: number }>;
}

export const FaultRiskChart: React.FC<FaultRiskChartProps> = ({
  data = [
    { time: '00:00', probability: 12, threshold: 75 },
    { time: '04:00', probability: 10, threshold: 75 },
    { time: '08:00', probability: 28, threshold: 75 },
    { time: '12:00', probability: 64, threshold: 75 },
    { time: '16:00', probability: 78, threshold: 75 },
    { time: '20:00', probability: 45, threshold: 75 },
    { time: '23:59', probability: 22, threshold: 75 },
  ],
}) => {
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            AI Fault Risk Probability Trend
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Machine learning equipment failure probability curve (%)</p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[0, 100]} unit="%" />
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
            <Line type="monotone" dataKey="probability" name="Fault Risk (%)" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="stepAfter" dataKey="threshold" name="Critical Threshold (75%)" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
