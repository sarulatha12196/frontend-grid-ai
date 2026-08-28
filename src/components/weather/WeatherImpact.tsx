import React from 'react';
import { WeatherImpact as WeatherImpactType } from '../../types';
import { Zap, Activity, Sun, Wind, Thermometer, ShieldCheck } from 'lucide-react';

interface WeatherImpactProps {
  impact: WeatherImpactType;
}

export const WeatherImpact: React.FC<WeatherImpactProps> = ({ impact }) => {
  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-6">
      <div>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          Grid Weather Impact Analytics
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">Automated impact factors of current environmental conditions on electrical infrastructure</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
          <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-slate-400 font-medium">Demand Multiplier</span>
            <p className="text-lg font-bold text-white mt-0.5">{impact.electricityDemandMultiplier}x</p>
            <p className="text-[11px] text-amber-400 mt-1">+{impact.loadForecastAdjustmentPercent}% cooling load demand</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
          <Sun className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-slate-400 font-medium">Solar Generation Efficiency</span>
            <p className="text-lg font-bold text-white mt-0.5">{impact.solarGenerationEfficiencyPercent}%</p>
            <p className="text-[11px] text-slate-400 mt-1">High irradiance boost</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
          <Thermometer className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-slate-400 font-medium">Transformer Temp Offset</span>
            <p className="text-lg font-bold text-white mt-0.5">+{impact.transformerTempOffsetC}°C</p>
            <p className="text-[11px] text-rose-400 mt-1">+{impact.equipmentFaultRiskIncreasePercent}% fault risk elevate</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-slate-400 font-medium">Grid Stability Index</span>
            <p className="text-lg font-bold text-white mt-0.5">{impact.gridStabilityIndex} / 100</p>
            <p className="text-[11px] text-emerald-400 mt-1">Nominal operating range</p>
          </div>
        </div>
      </div>
    </div>
  );
};
