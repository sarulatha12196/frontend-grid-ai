import React, { useEffect, useState } from 'react';
import { recommendationApi } from '../services/recommendationApi';
import { Recommendation } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { useToast } from '../hooks/useToast';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { SkeletonTable } from '../components/common/SkeletonLoader';

export const Recommendations: React.FC = () => {
  const { addToast } = useToast();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    recommendationApi.getRecommendations()
      .then((res) => setRecommendations(res))
      .finally(() => setIsLoading(false));
  }, []);

  const handleApply = async (id: string) => {
    try {
      const res = await recommendationApi.applyRecommendation(id);
      setRecommendations((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'Applied' } : r)));
      addToast('success', 'Recommendation Executed', res.message);
    } catch {
      addToast('error', 'Action Failed', 'Could not apply recommendation.');
    }
  };

  const handleDismiss = async (id: string) => {
    try {
      const res = await recommendationApi.dismissRecommendation(id);
      setRecommendations((prev) => prev.filter((r) => r.id !== id));
      addToast('info', 'Recommendation Dismissed', res.message);
    } catch {
      addToast('error', 'Action Failed', 'Could not dismiss recommendation.');
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold text-xs border border-cyan-500/30 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Neural Engine Dispatch
          </span>
        </div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight mt-2 flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          AI Operational Recommendations & Optimization
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Automated decision support for load shedding, thermal protection, and renewable dispatch
        </p>
      </div>

      {/* Recommendations List */}
      {isLoading ? (
        <SkeletonTable />
      ) : (
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl"
            >
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-cyan-400 font-bold text-xs">{rec.id}</span>
                  <StatusBadge status={rec.priority} size="sm" />
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold">
                    {rec.category}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold">
                    Confidence: {rec.confidenceScore}%
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight">{rec.recommendation}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <p className="text-amber-400 font-bold mb-1">Reason & Diagnostic:</p>
                    <p className="text-slate-300">{rec.reason}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <p className="text-cyan-400 font-bold mb-1">Expected Grid Impact:</p>
                    <p className="text-slate-300">{rec.expectedImpact}</p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500">Generated: {rec.timestamp}</p>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 shrink-0 self-end lg:self-center">
                {rec.status === 'Applied' ? (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    <CheckCircle2 className="w-4 h-4" /> Executed & Applied
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() => handleDismiss(rec.id)}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
                      title="Dismiss Recommendation"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleApply(rec.id)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-colors"
                    >
                      <Sparkles className="w-4 h-4" /> Apply Recommendation
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
