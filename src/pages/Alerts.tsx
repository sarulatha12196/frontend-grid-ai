import React, { useEffect, useState } from 'react';
import { alertApi } from '../services/alertApi';
import { Alert } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { useToast } from '../hooks/useToast';
import { Bell, CheckCircle2, ShieldCheck, Filter, Wrench } from 'lucide-react';
import { SkeletonTable } from '../components/common/SkeletonLoader';

export const Alerts: React.FC = () => {
  const { addToast } = useToast();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>('All');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  useEffect(() => {
    alertApi.getAlerts()
      .then((res) => setAlerts(res))
      .finally(() => setIsLoading(false));
  }, []);

  const handleAcknowledge = async (id: string) => {
    try {
      const res = await alertApi.acknowledgeAlert(id);
      setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Acknowledged' } : a)));
      addToast('info', 'Alert Acknowledged', res.message);
    } catch {
      addToast('error', 'Action Failed', 'Could not acknowledge alert.');
    }
  };

  const handleResolve = async (id: string) => {
    try {
      const res = await alertApi.resolveAlert(id);
      setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Resolved' } : a)));
      addToast('success', 'Alert Marked Resolved', res.message);
    } catch {
      addToast('error', 'Action Failed', 'Could not resolve alert.');
    }
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'All') return true;
    if (filter === 'Active') return a.status === 'Active';
    if (filter === 'Resolved') return a.status === 'Resolved';
    return a.category === filter || a.riskLevel === filter;
  });

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <Bell className="w-8 h-8 text-rose-400" />
            Grid Event Alerts & Warning Notification Center
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time event logging, severity prioritization, and dispatch instructions
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs">
          <Filter className="w-4 h-4 text-cyan-400 ml-2 mr-1" />
          {['All', 'Active', 'Critical', 'High', 'Medium', 'Low', 'Resolved'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1 font-semibold rounded-xl transition-colors ${
                filter === tab ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      {isLoading ? (
        <SkeletonTable />
      ) : (
        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-cyan-400 font-bold text-xs">{alert.id}</span>
                  <StatusBadge status={alert.riskLevel} size="sm" />
                  <span className="font-bold text-white text-base">{alert.type}</span>
                  <span className="text-xs text-slate-400">Equipment: <strong className="text-slate-200">{alert.gridEquipmentId}</strong></span>
                </div>

                <p className="text-slate-300 text-xs">{alert.description}</p>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs">
                  <span className="text-cyan-400 font-semibold">Recommended Dispatch Action: </span>
                  <span className="text-slate-300">{alert.recommendedAction}</span>
                </div>

                <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span>Timestamp: {alert.timestamp}</span>
                  <span>Status: <strong className="text-slate-200">{alert.status}</strong></span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={() => setSelectedAlert(alert)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors"
                >
                  Details
                </button>

                {alert.status === 'Active' && (
                  <button
                    onClick={() => handleAcknowledge(alert.id)}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/10 transition-colors"
                  >
                    Acknowledge
                  </button>
                )}

                {alert.status !== 'Resolved' && (
                  <button
                    onClick={() => handleResolve(alert.id)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/10 transition-colors"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="font-mono text-cyan-400 font-bold text-sm">{selectedAlert.id}</span>
              <StatusBadge status={selectedAlert.riskLevel} size="sm" />
            </div>

            <h3 className="font-bold text-white text-lg">{selectedAlert.type}</h3>
            <p className="text-slate-300 text-xs">{selectedAlert.description}</p>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <p className="text-cyan-400 font-bold mb-1">Recommended Action:</p>
              <p className="text-slate-300">{selectedAlert.recommendedAction}</p>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setSelectedAlert(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
