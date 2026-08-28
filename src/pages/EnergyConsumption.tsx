import React, { useEffect, useState } from 'react';
import { energyApi } from '../services/energyApi';
import { EnergyData } from '../types';
import { EnergyConsumptionChart } from '../components/charts/EnergyConsumptionChart';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { Zap, Calendar, TrendingUp, Filter } from 'lucide-react';

export const EnergyConsumption: React.FC = () => {
  const [energyData, setEnergyData] = useState<EnergyData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [startDate, setStartDate] = useState('2026-08-01');
  const [endDate, setEndDate] = useState('2026-08-20');

  useEffect(() => {
    energyApi.getConsumption('daily')
      .then((res) => setEnergyData(res))
      .finally(() => setIsLoading(false));
  }, []);

  const handleFilter = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await energyApi.getConsumptionByDateRange(startDate, endDate);
      setEnergyData(res);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <Zap className="w-8 h-8 text-emerald-400" />
            Energy Consumption Analytics
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Aggregated grid distribution volume, peak demand periods, and trend analysis
          </p>
        </div>

        {/* Date Filter Form */}
        <form onSubmit={handleFilter} className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-2 rounded-2xl border border-slate-800 text-xs">
          <Calendar className="w-4 h-4 text-cyan-400 ml-2" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl flex items-center gap-1 transition-colors"
          >
            <Filter className="w-3.5 h-3.5" /> Apply
          </button>
        </form>
      </div>

      {/* Metrics Row */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Current Rate</span>
            <p className="text-2xl font-black text-cyan-400 mt-1">{energyData?.currentConsumptionMWh} MWh</p>
            <span className="text-[10px] text-slate-500">Live demand rate</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Daily Volume</span>
            <p className="text-2xl font-black text-white mt-1">{energyData?.dailyConsumptionMWh.toLocaleString()} MWh</p>
            <span className="text-[10px] text-emerald-400">+{energyData?.trendPercentage}% vs yesterday</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Weekly Total</span>
            <p className="text-2xl font-black text-white mt-1">{energyData?.weeklyConsumptionMWh.toLocaleString()} MWh</p>
            <span className="text-[10px] text-slate-500">7-day rolling window</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Monthly Total</span>
            <p className="text-2xl font-black text-white mt-1">{energyData?.monthlyConsumptionMWh.toLocaleString()} MWh</p>
            <span className="text-[10px] text-slate-500">Monthly aggregate</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Peak Demand</span>
            <p className="text-2xl font-black text-amber-400 mt-1">{energyData?.peakConsumptionMW} MW</p>
            <span className="text-[10px] text-amber-400">Evening 18:30 peak</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 font-semibold uppercase">Off-Peak Rate</span>
            <p className="text-2xl font-black text-emerald-400 mt-1">{energyData?.offPeakConsumptionMW} MW</p>
            <span className="text-[10px] text-slate-500">Base night load</span>
          </div>
        </div>
      )}

      {/* Main Consumption Breakdown Chart */}
      {isLoading ? (
        <SkeletonChart />
      ) : (
        energyData && (
          <EnergyConsumptionChart
            hourlyData={energyData.hourlyHistory}
            dailyData={energyData.dailyHistory}
            monthlyData={energyData.monthlyHistory}
          />
        )
      )}
    </div>
  );
};
