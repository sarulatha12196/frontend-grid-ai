import React, { useEffect, useState } from 'react';
import { useGridData } from '../context/GridDataContext';
import { gridApi } from '../services/gridApi';
import { Substation, Transformer } from '../types';
import { StatusBadge } from '../components/common/StatusBadge';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { Activity, Zap, Cpu, AlertTriangle, ShieldCheck } from 'lucide-react';

export const GridOverview: React.FC = () => {
  const { grid } = useGridData();
  const [substations, setSubstations] = useState<Substation[]>([]);
  const [transformers, setTransformers] = useState<Transformer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([gridApi.getSubstations(), gridApi.getTransformers()])
      .then(([subRes, transRes]) => {
        setSubstations(subRes);
        setTransformers(transRes);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Page Title Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <Activity className="w-8 h-8 text-cyan-400" />
          Grid Architecture & Topology Overview
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          High-level capacity distribution, substations, transformers, and active fault matrix
        </p>
      </div>

      {/* Grid Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 text-xs">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Total Capacity</span>
          <p className="text-xl font-bold text-white mt-1">{grid.capacityMW} MW</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Current Demand</span>
          <p className="text-xl font-bold text-cyan-400 mt-1">{grid.currentDemandMW} MW</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Available Reserve</span>
          <p className="text-xl font-bold text-emerald-400 mt-1">{grid.availableCapacityMW} MW</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Grid Health</span>
          <p className="text-xl font-bold text-emerald-400 mt-1">{grid.healthScore}%</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Substations</span>
          <p className="text-xl font-bold text-white mt-1">{grid.totalSubstations}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Transformers</span>
          <p className="text-xl font-bold text-white mt-1">{grid.totalTransformers}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Active Faults</span>
          <p className="text-xl font-bold text-rose-400 mt-1">{grid.activeFaultsCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-slate-400 font-semibold uppercase">Renewable %</span>
          <p className="text-xl font-bold text-yellow-400 mt-1">{grid.renewableContributionPercent}%</p>
        </div>
      </div>

      {/* Visual Substation Topology */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-cyan-400" />
          Substation Topology Status Map
        </h3>

        {isLoading ? (
          <SkeletonTable />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {substations.map((sub) => (
              <div
                key={sub.id}
                className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-cyan-400 font-bold">{sub.id}</span>
                    <h4 className="font-bold text-white text-sm mt-0.5">{sub.name}</h4>
                    <p className="text-slate-400 text-xs">{sub.region}</p>
                  </div>
                  <StatusBadge status={sub.status} size="sm" />
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Load:</span>
                    <span className="font-bold">{sub.currentLoadMW} MW / {sub.capacityMW} MW</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        (sub.currentLoadMW / sub.capacityMW) > 0.85 ? 'bg-amber-400' : 'bg-cyan-400'
                      }`}
                      style={{ width: `${(sub.currentLoadMW / sub.capacityMW) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-slate-400 pt-1">
                    <span>Transformers: {sub.transformersCount}</span>
                    <span>Health: {sub.healthScore}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Transformers Telemetry Table */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-400" />
          Transformer Telemetry & Thermal Diagnostics
        </h3>

        {isLoading ? (
          <SkeletonTable />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Transformer ID</th>
                  <th className="py-3 px-4">Substation</th>
                  <th className="py-3 px-4">Load %</th>
                  <th className="py-3 px-4">Voltage</th>
                  <th className="py-3 px-4">Current</th>
                  <th className="py-3 px-4">Winding Temp</th>
                  <th className="py-3 px-4">Oil Temp</th>
                  <th className="py-3 px-4">Fault Risk</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {transformers.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-cyan-400">{t.id}</td>
                    <td className="py-3 px-4">{t.substationName}</td>
                    <td className="py-3 px-4 font-bold">{t.loadPercentage}%</td>
                    <td className="py-3 px-4">{t.voltageV} V</td>
                    <td className="py-3 px-4">{t.currentA} A</td>
                    <td className="py-3 px-4">
                      <span className={t.temperatureC > 75 ? 'text-rose-400 font-bold' : 'text-slate-200'}>
                        {t.temperatureC}°C
                      </span>
                    </td>
                    <td className="py-3 px-4">{t.oilTemperatureC}°C</td>
                    <td className="py-3 px-4">
                      <span className={t.faultProbability > 70 ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                        {t.faultProbability}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={t.status} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
