import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="h-4 bg-slate-800 rounded w-1/3"></div>
      <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
    </div>
    <div className="h-8 bg-slate-800 rounded w-2/3 mb-3"></div>
    <div className="h-3 bg-slate-800 rounded w-1/2"></div>
  </div>
);

export const SkeletonChart: React.FC = () => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 animate-pulse">
    <div className="flex items-center justify-between mb-6">
      <div className="h-5 bg-slate-800 rounded w-1/4"></div>
      <div className="h-8 bg-slate-800 rounded w-1/3"></div>
    </div>
    <div className="h-64 bg-slate-800/50 rounded-xl flex items-end justify-between p-4 gap-2">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="w-full bg-slate-800 rounded-t"
          style={{ height: `${Math.floor(Math.random() * 60) + 20}%` }}
        ></div>
      ))}
    </div>
  </div>
);

export const SkeletonTable: React.FC = () => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 animate-pulse">
    <div className="h-5 bg-slate-800 rounded w-1/5 mb-4"></div>
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-12 bg-slate-800/40 rounded-lg"></div>
      ))}
    </div>
  </div>
);
