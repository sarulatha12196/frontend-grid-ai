import React from 'react';
import { WeatherAlert } from '../../types';
import { AlertTriangle, ShieldAlert, Clock, MapPin } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
}

export const WeatherAlerts: React.FC<WeatherAlertsProps> = ({ alerts }) => {
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-400" />
          Active Meteorological Advisories & Weather Alerts
        </h3>
        <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold border border-rose-500/30">
          {alerts.length} Active
        </span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <StatusBadge status={alert.severity} size="sm" />
                <span className="font-bold text-white text-sm">{alert.title}</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {alert.type}
                </span>
              </div>
              <p className="text-slate-300 text-xs">{alert.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  Regions: {alert.affectedRegions.join(', ')}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  Window: {alert.startTime} → {alert.endTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
