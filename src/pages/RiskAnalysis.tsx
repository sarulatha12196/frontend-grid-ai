import React, { useEffect, useState } from 'react';
import { riskApi } from '../services/riskApi';
import { RiskAnalysis as RiskAnalysisType } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { SkeletonCard } from '../components/common/SkeletonLoader';
import { ShieldAlert, Cpu, Activity, Thermometer, CloudSun, Sparkles } from 'lucide-react';

export const RiskAnalysis: React.FC = () => {
  const [riskData, setRiskData] = useState<RiskAnalysisType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    riskApi.getRiskAnalysis()
      .then((res) => setRiskData(res))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-amber-400" />
          AI Grid Security & Risk Analysis Matrix
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Multi-dimensional risk evaluation across thermal, voltage, load, and meteorological factors
        </p>
      </div>

      {/* Main Risk Gauges */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {Array.from({ length: 7 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        riskData && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 flex flex-col justify-between">
              <span className="text-slate-400 font-semibold uppercase">Overall Grid Risk</span>
              <p className="text-3xl font-black text-amber-400 mt-2">{riskData.overallScore} / 100</p>
              <div className="mt-2"><StatusBadge status={riskData.overallLevel} size="sm" /></div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Grid Infrastructure</span>
              <p className="text-2xl font-bold text-emerald-400 mt-2">{riskData.gridRisk}%</p>
              <span className="text-[10px] text-slate-500">Low structural stress</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Transformer Risk</span>
              <p className="text-2xl font-bold text-rose-400 mt-2">{riskData.transformerRisk}%</p>
              <span className="text-[10px] text-rose-400">TR-102-A thermal load</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Voltage Stability</span>
              <p className="text-2xl font-bold text-emerald-400 mt-2">{riskData.voltageRisk}%</p>
              <span className="text-[10px] text-slate-500">Nominal 401 kV</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Frequency Risk</span>
              <p className="text-2xl font-bold text-emerald-400 mt-2">{riskData.frequencyRisk}%</p>
              <span className="text-[10px] text-slate-500">Stable 49.98 Hz</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Weather Factor</span>
              <p className="text-2xl font-bold text-amber-400 mt-2">{riskData.weatherRisk}%</p>
              <span className="text-[10px] text-amber-400">34°C ambient heat</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Peak Load Surge</span>
              <p className="text-2xl font-bold text-amber-400 mt-2">{riskData.loadRisk}%</p>
              <span className="text-[10px] text-slate-500">Evening demand ramp</span>
            </div>
          </div>
        )
      )}

      {/* AI Explanations */}
      {riskData && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            AI Autonomous Risk Diagnosis & Explanations
          </h3>

          <div className="space-y-3">
            {riskData.aiExplanations.map((exp, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200 leading-relaxed flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-400 font-bold flex items-center justify-center shrink-0 border border-cyan-500/30">
                  {i + 1}
                </span>
                <p className="pt-0.5">{exp}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
