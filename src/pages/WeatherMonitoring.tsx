import React, { useEffect, useState } from 'react';
import { weatherApi } from '../services/weatherApi';
import { WeatherData, WeatherForecast as WeatherForecastType, WeatherAlert, WeatherImpact as WeatherImpactType } from '../types';
import { CurrentWeatherCard } from '../components/weather/CurrentWeatherCard';
import { WeatherForecast } from '../components/weather/WeatherForecast';
import { WeatherMetrics } from '../components/weather/WeatherMetrics';
import { WeatherAlerts } from '../components/weather/WeatherAlerts';
import { WeatherImpact } from '../components/weather/WeatherImpact';
import { WeatherAIInsights } from '../components/weather/WeatherAIInsights';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { CloudSun } from 'lucide-react';

export const WeatherMonitoring: React.FC = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<WeatherForecastType | null>(null);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [impact, setImpact] = useState<WeatherImpactType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      weatherApi.getCurrentWeather(),
      weatherApi.getWeatherForecast(),
      weatherApi.getWeatherAlerts(),
      weatherApi.getWeatherImpact(),
    ])
      .then(([curRes, foreRes, altRes, impRes]) => {
        setCurrentWeather(curRes);
        setForecast(foreRes);
        setAlerts(altRes);
        setImpact(impRes);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <CloudSun className="w-8 h-8 text-amber-400" />
          Smart Grid Weather Intelligence Module
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Real-time meteorological telemetry, grid impact modeling, and AI weather insights
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <SkeletonCard />
          <SkeletonChart />
        </div>
      ) : (
        <>
          {currentWeather && <CurrentWeatherCard weather={currentWeather} />}
          {currentWeather && <WeatherMetrics weather={currentWeather} />}
          {impact && <WeatherImpact impact={impact} />}
          <WeatherAIInsights />
          {alerts.length > 0 && <WeatherAlerts alerts={alerts} />}
          {forecast && <WeatherForecast forecast={forecast} />}
        </>
      )}
    </div>
  );
};
