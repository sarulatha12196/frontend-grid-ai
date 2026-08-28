import React, { useEffect, useState } from 'react';
import { useGridData } from '../context/GridDataContext';
import { MetricCard } from '../components/cards/MetricCard';
import { LoadForecastChart } from '../components/charts/LoadForecastChart';
import { EnergyConsumptionChart } from '../components/charts/EnergyConsumptionChart';
import { VoltageFrequencyChart } from '../components/charts/VoltageFrequencyChart';
import { RenewableChart } from '../components/charts/RenewableChart';
import { FaultRiskChart } from '../components/charts/FaultRiskChart';
import { WeatherImpactChart } from '../components/charts/WeatherImpactChart';

import {
  Activity,
  Zap,
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  Sun,
  CloudSun,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

import { energyApi } from '../services/energyApi';
import { forecastApi } from '../services/forecastApi';
import { renewableApi } from '../services/renewableApi';
import { monitoringApi } from '../services/monitoringApi';

import { EnergyData, ForecastData, RenewableData, MonitoringData } from '../types';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { ErrorState } from '../components/common/ErrorState';

export const Dashboard: React.FC = () => {
  const { grid, weather, refreshGridData } = useGridData();

  const [energyData, setEnergyData] = useState<EnergyData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [renewableData, setRenewableData] = useState<RenewableData | null>(null);
  const [streamHistory, setStreamHistory] = useState<MonitoringData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboardData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [eRes, fRes, rRes, hRes] = await Promise.all([
        energyApi.getConsumption('daily'),
        forecastApi.getForecast('24h'),
        renewableApi.getRenewableData(),
        monitoringApi.getHistoricalStream(15),
      ]);
      setEnergyData(eRes);
      setForecastData(fRes);
      setRenewableData(rRes);
      setStreamHistory(hRes);
    } catch (err: any) {
      console.error('Failed to load dashboard data:', err);
      setError('Unable to fetch smart grid analytics data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (error) {
    return <ErrorState message={error} onRetry={loadDashboardData} />;
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header Summary Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold text-xs border border-cyan-500/30 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> AI Executive Dashboard
            </span>
            <span className="text-xs text-slate-400">• Real-Time Autonomous Grid Monitoring</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight mt-2">
            Smart Grid Operations Center
          </h1>
          <p className="text-slate-400 text-xs lg:text-sm mt-1">
            Monitoring {grid.name} ({grid.capacityMW} MW Capacity)
          </p>
        </div>

        <button
          onClick={() => {
            refreshGridData();
            loadDashboardData();
          }}
          className="self-start md:self-auto flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh Telemetry
        </button>
      </div>

      {/* RESULT CARDS GRID */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 7 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Grid Health */}
          <MetricCard
            title="Grid Health"
            value={`${grid.healthScore}%`}
            subtitle="Overall Stability Score"
            status={grid.status}
            icon={Activity}
            iconColor="text-emerald-400"
            trend={{ value: '+1.2%', isPositive: true, label: 'vs last week' }}
            footerText={`${grid.totalSubstations} Substations / ${grid.totalTransformers} Transformers`}
          />

          {/* Card 2: Current Load */}
          <MetricCard
            title="Current Load"
            value={`${grid.currentDemandMW} MW`}
            subtitle={`Load Capacity (${((grid.currentDemandMW / grid.capacityMW) * 100).toFixed(1)}%)`}
            icon={Zap}
            iconColor="text-cyan-400"
            trend={{ value: '+4.2%', isPositive: true, label: 'peak trend' }}
            footerText={`Available: ${grid.availableCapacityMW} MW reserve`}
          />

          {/* Card 3: Energy Consumption */}
          <MetricCard
            title="Energy Consumption"
            value={`${energyData?.dailyConsumptionMWh.toLocaleString()} MWh`}
            subtitle="Daily Aggregated Volume"
            icon={TrendingUp}
            iconColor="text-blue-400"
            trend={{ value: `${energyData?.trendPercentage}%`, isPositive: true, label: 'growth' }}
            footerText={`Monthly Total: ${energyData?.monthlyConsumptionMWh.toLocaleString()} MWh`}
          />

          {/* Card 4: Active Alerts */}
          <MetricCard
            title="Active Alerts"
            value="4 System Alerts"
            subtitle="2 Critical, 1 Warning"
            status="CRITICAL"
            icon={AlertTriangle}
            iconColor="text-rose-400"
            trend={{ value: '-2 alerts', isPositive: true, label: 'resolved today' }}
            footerText="Equipment thermal limit watch"
          />

          {/* Card 5: Fault Risk */}
          <MetricCard
            title="Fault Risk Probability"
            value="32%"
            subtitle="Medium Risk Level"
            status="MEDIUM"
            icon={ShieldAlert}
            iconColor="text-amber-400"
            trend={{ value: '-5%', isPositive: true, label: 'AI safety margin' }}
            footerText="TR-102-A high thermal load"
          />

          {/* Card 6: Renewable Energy */}
          <MetricCard
            title="Renewable Contribution"
            value={`${renewableData?.renewableContributionPercent}%`}
            subtitle={`Generation: ${renewableData?.totalCurrentGenerationMW} MW`}
            icon={Sun}
            iconColor="text-yellow-400"
            trend={{ value: '+14.8%', isPositive: true, label: 'solar peak' }}
            footerText={`Solar: ${renewableData?.solarGenerationMW} MW | Wind: ${renewableData?.windGenerationMW} MW`}
          />

          {/* Card 7: Weather */}
          <MetricCard
            title="Weather Monitoring"
            value={`${weather.temperatureC}°C`}
            subtitle={`${weather.condition} (${weather.humidityPercent}% Humidity)`}
            status={weather.weatherRiskLevel}
            icon={CloudSun}
            iconColor="text-teal-400"
            badgeText={`Rain Prob: ${weather.rainProbabilityPercent}%`}
            footerText={`Wind: ${weather.windSpeedKmh} km/h ${weather.windDirection}`}
          />
        </div>
      )}

      {/* CHARTS GRID */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonChart />
          <SkeletonChart />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Row 1: Load Forecast & Energy Consumption */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {forecastData && <LoadForecastChart data={forecastData.points} />}
            {energyData && (
              <EnergyConsumptionChart
                hourlyData={energyData.hourlyHistory}
                dailyData={energyData.dailyHistory}
                monthlyData={energyData.monthlyHistory}
              />
            )}
          </div>

          {/* Row 2: Voltage/Frequency & Renewable Generation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VoltageFrequencyChart history={streamHistory} />
            {renewableData && <RenewableChart data={renewableData.generationTrends} />}
          </div>

          {/* Row 3: Fault Risk & Weather Impact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FaultRiskChart />
            <WeatherImpactChart />
          </div>
        </div>
      )}
    </div>
  );
};
