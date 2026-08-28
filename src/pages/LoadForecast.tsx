import React, { useEffect, useState } from 'react';
import { forecastApi } from '../services/forecastApi';
import { ForecastData } from '../types';
import { LoadForecastChart } from '../components/charts/LoadForecastChart';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { TrendingUp, Clock, Sparkles, AlertCircle } from 'lucide-react';

export const LoadForecast: React.FC = () => {
  const [horizon, setHorizon] = useState<'24h' | '7d' | '30d'>('24h');
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchForecastData = (selectedHorizon: '24h' | '7d' | '30d') => {
    setIsLoading(true);
    forecastApi.getForecast(selectedHorizon)
      .then((res) => setForecast(res))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchForecastData(horizon);
  }, [horizon]);

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold text-xs border border-cyan-500/30 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Neural AI Load Model
          </span>
        </div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight mt-2 flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-cyan-400" />
          AI Predictive Load Forecasting
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Deep learning time-series regression models forecasting grid load demand
        </p>
      </div>

      {/* Highlights Banner */}
      {forecast && (
        <div className="bg-gradient-to-r from-purple-950/60 via-slate-900 to-cyan-950/60 border border-purple-500/30 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-500/20 text-purple-300 rounded-2xl border border-purple-500/40 shrink-0">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-wider text-purple-400">AI Intelligence Insight</p>
              <h2 className="text-lg font-bold text-white mt-0.5">
                Predicted Peak Load: {forecast.peakLoadMW} MW at {forecast.peakTime}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Model confidence rating: <span className="text-emerald-400 font-bold">{forecast.confidenceScore}%</span> based on historical weather & industrial consumption trends.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Row */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        forecast && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Current Grid Load</span>
              <p className="text-2xl font-black text-cyan-400 mt-1">{forecast.currentLoadMW} MW</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">AI Predicted Load</span>
              <p className="text-2xl font-black text-purple-400 mt-1">{forecast.predictedLoadMW} MW</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Peak Load Horizon</span>
              <p className="text-2xl font-black text-amber-400 mt-1">{forecast.peakLoadMW} MW</p>
              <span className="text-[10px] text-amber-400">Peak at {forecast.peakTime}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-slate-400 font-semibold uppercase">Minimum Load</span>
              <p className="text-2xl font-black text-emerald-400 mt-1">{forecast.minLoadMW} MW</p>
              <span className="text-[10px] text-slate-500">Min at {forecast.minTime}</span>
            </div>
          </div>
        )
      )}

      {/* Main Forecast Chart */}
      {isLoading ? (
        <SkeletonChart />
      ) : (
        forecast && (
          <LoadForecastChart
            data={forecast.points}
            onHorizonChange={(newHorizon) => setHorizon(newHorizon)}
          />
        )
      )}
    </div>
  );
};
