import React, { useEffect, useState } from 'react';
import { faultApi } from '../services/faultApi';
import { Fault } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { useToast } from '../hooks/useToast';
import { AlertTriangle, ShieldAlert, CheckCircle2, Wrench, Filter } from 'lucide-react';
import { SkeletonTable } from '../components/common/SkeletonLoader';

export const FaultDetection: React.FC = () => {
  const { addToast } = useToast();
  const [faults, setFaults] = useState<Fault[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');

  useEffect(() => {
    faultApi.getFaults()
      .then((res) => setFaults(res))
      .finally(() => setIsLoading(false));
  }, []);

  const handleResolve = async (id: string) => {
    try {
      const res = await faultApi.resolveFault(id);
      setFaults((prev) => prev.map((f) => (f.id === id ? { ...f, status: 'Resolved' } : f)));
      addToast('success', 'Fault Resolved', res.message);
    } catch {
      addToast('error', 'Action Failed', 'Could not resolve fault.');
    }
  };

  const filteredFaults = faults.filter((f) => selectedSeverity === 'ALL' || f.severity === selectedSeverity);

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-rose-400" />
            AI Predictive Fault Detection & Anomaly Matrix
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Machine learning anomaly detection across transformers, lines, and substation buses
          </p>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs">
          <Filter className="w-4 h-4 text-cyan-400 ml-2 mr-1" />
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSelectedSeverity(sev)}
              className={`px-3 py-1 font-semibold rounded-xl transition-colors ${
                selectedSeverity === sev ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Faults List */}
      {isLoading ? (
        <SkeletonTable />
      ) : (
        <div className="space-y-4">
          {filteredFaults.map((fault) => (
            <div
              key={fault.id}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-cyan-400 font-bold text-xs">{fault.id}</span>
                  <span className="font-bold text-white text-base">{fault.faultType}</span>
                  <StatusBadge status={fault.severity} size="sm" />
                  <span className="text-xs text-slate-400">Equipment: <strong className="text-slate-200">{fault.equipmentId}</strong> ({fault.equipmentType})</span>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs space-y-1">
                  <p className="text-cyan-300 font-medium">Recommended AI Action:</p>
                  <p className="text-slate-300">{fault.recommendedAction}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span>Probability: <strong className="text-rose-400">{fault.probability}%</strong></span>
                  <span>AI Confidence: <strong className="text-emerald-400">{fault.confidence}%</strong></span>
                  <span>Detected: {fault.detectionTime}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end lg:self-center shrink-0">
                {fault.status === 'Resolved' ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    <CheckCircle2 className="w-4 h-4" /> Resolved
                  </span>
                ) : (
                  <button
                    onClick={() => handleResolve(fault.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-rose-500/20 transition-colors"
                  >
                    <Wrench className="w-4 h-4" /> Resolve Fault
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
