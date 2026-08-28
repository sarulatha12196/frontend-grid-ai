import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: {
    value: string;
    isPositive: boolean;
    label?: string;
  };
  status?: string;
  badgeText?: string;
  footerText?: string;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = 'text-cyan-400',
  trend,
  status,
  badgeText,
  footerText,
  className = '',
}) => {
  return (
    <div
      className={`bg-slate-900/70 backdrop-blur-md border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300 rounded-2xl p-5 flex flex-col justify-between group shadow-lg shadow-slate-950/40 ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</span>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <div className={`p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 ${iconColor} group-hover:scale-105 transition-transform`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="my-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">{value}</span>
          {status && <StatusBadge status={status} size="sm" />}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
        {trend ? (
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 font-semibold rounded-md px-1.5 py-0.5 ${
                trend.isPositive ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
              }`}
            >
              {trend.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              {trend.value}
            </span>
            {trend.label && <span className="text-slate-400">{trend.label}</span>}
          </div>
        ) : badgeText ? (
          <span className="text-slate-400 font-medium">{badgeText}</span>
        ) : (
          <span className="text-slate-500">{footerText || 'Real-time telemetry'}</span>
        )}
      </div>
    </div>
  );
};
