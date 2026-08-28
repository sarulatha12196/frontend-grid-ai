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
import { MonitoringData } from '../../types';

interface VoltageFrequencyChartProps {
  history: MonitoringData[];
}

export const VoltageFrequencyChart: React.FC<VoltageFrequencyChartProps> = ({ history }) => {
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
            Voltage & Frequency Stability
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Real-time bus line voltage (kV) and grid frequency (Hz)</p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="timestamp" stroke="#94a3b8" fontSize={10} tickLine={false} />
            <YAxis yAxisId="left" stroke="#38bdf8" fontSize={11} domain={[390, 410]} tickLine={false} unit="V" />
            <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" fontSize={11} domain={[49.8, 50.2]} tickLine={false} unit="Hz" />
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
            <Line yAxisId="left" type="monotone" dataKey="voltageV" name="Voltage (V)" stroke="#38bdf8" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="frequencyHz" name="Frequency (Hz)" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
