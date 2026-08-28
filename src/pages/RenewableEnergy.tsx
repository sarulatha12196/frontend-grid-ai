import React, { useEffect, useState } from 'react';
import { renewableApi } from '../services/renewableApi';
import { RenewableData } from '../types';
import { RenewableChart } from '../components/charts/RenewableChart';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { Sun, Wind, BatteryCharging, Zap } from 'lucide-react';

export const RenewableEnergy: React.FC = () => {
  const [renewable, setRenewable] = useState<RenewableData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    renewableApi.getRenewableData()
      .then((res) => setRenewable(res))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <Sun className="w-8 h-8 text-yellow-400" />
          Renewable Energy Integration & BESS Dashboard
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Solar PV farm output, wind turbine generation telemetry, and battery state of charge (SoC)
        </p>
      </div>

      {/* Metric Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        renewable && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Total Current Output</span>
              <p className="text-2xl font-black text-yellow-400 mt-1">{renewable.totalCurrentGenerationMW} MW</p>
              <span className="text-[10px] text-yellow-400">{renewable.renewableContributionPercent}% grid contribution</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Solar PV Generation</span>
              <p className="text-2xl font-black text-amber-400 mt-1">{renewable.solarGenerationMW} MW</p>
              <span className="text-[10px] text-slate-500">Cap: {renewable.solarCapacityMW} MW</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Wind Turbines</span>
              <p className="text-2xl font-black text-teal-400 mt-1">{renewable.windGenerationMW} MW</p>
              <span className="text-[10px] text-slate-500">Cap: {renewable.windCapacityMW} MW</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Battery Storage (BESS)</span>
              <p className="text-2xl font-black text-emerald-400 mt-1">{renewable.batteryStorageMWh} MWh</p>
              <span className="text-[10px] text-emerald-400">SoC: {renewable.batteryStateOfChargePercent}%</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Renewable Capacity</span>
              <p className="text-2xl font-black text-white mt-1">{renewable.totalRenewableCapacityMW} MW</p>
              <span className="text-[10px] text-slate-500">Installed nameplate</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Clean Energy Share</span>
              <p className="text-2xl font-black text-emerald-400 mt-1">{renewable.renewableContributionPercent}%</p>
              <span className="text-[10px] text-emerald-400">Low carbon footprint</span>
            </div>
          </div>
        )
      )}

      {/* Generation Trend Chart */}
      {isLoading ? (
        <SkeletonChart />
      ) : (
        renewable && <RenewableChart data={renewable.generationTrends} />
      )}
    </div>
  );
};
