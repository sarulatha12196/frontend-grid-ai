import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Thermometer, Wind, CloudRain, Sun } from 'lucide-react';

export const WeatherAIInsights: React.FC = () => {
  const insights = [
    {
      icon: Thermometer,
      iconColor: 'text-amber-400',
      text: 'High temperature may increase electricity demand due to increased cooling load across Sector A and Sector B.',
      action: 'Pre-cool substations & schedule spinning reserves.',
    },
    {
      icon: Wind,
      iconColor: 'text-teal-400',
      text: 'High wind conditions may affect distribution-line stability in coastal sectors while boosting wind turbine generation by 22%.',
      action: 'Enable automatic reclosers & monitor line sag.',
    },
    {
      icon: CloudRain,
      iconColor: 'text-cyan-400',
      text: 'Expected evening rainfall may increase outage risk in vulnerable suburban grid areas due to moisture on insulator bushings.',
      action: 'Dispatch preventive crew watch to Sector D.',
    },
    {
      icon: Sun,
      iconColor: 'text-yellow-400',
      text: 'High solar radiation between 11:00 and 15:00 will maximize PV generation output to 220 MW.',
      action: 'Store excess solar energy into BESS batteries.',
    },
  ];

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          AI Weather Intelligence & Operational Insights
        </h3>
        <span className="text-xs text-cyan-400 font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">
          AI Engine Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex items-start gap-3">
              <div className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 ${item.iconColor} shrink-0 mt-0.5`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 flex-1">
                <p className="text-xs text-slate-200 leading-relaxed">{item.text}</p>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-400 pt-1">
                  <span>Recommendation: {item.action}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
