import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  Radio,
  FileSpreadsheet,
  Zap,
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  CloudSun,
  Sun,
  Bell,
  Sparkles,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Cpu,
  X,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/grid-overview', label: 'Grid Overview', icon: Activity },
  { path: '/live-monitoring', label: 'Live Monitoring', icon: Radio },
  { path: '/data-input', label: 'Data Input', icon: FileSpreadsheet },
  { path: '/energy-consumption', label: 'Energy Consumption', icon: Zap },
  { path: '/load-forecast', label: 'Load Forecast', icon: TrendingUp },
  { path: '/fault-detection', label: 'Fault Detection', icon: AlertTriangle },
  { path: '/risk-analysis', label: 'Risk Analysis', icon: ShieldAlert },
  { path: '/weather-monitoring', label: 'Weather Monitoring', icon: CloudSun },
  { path: '/renewable-energy', label: 'Renewable Energy', icon: Sun },
  { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/recommendations', label: 'AI Recommendations', icon: Sparkles },
  { path: '/reports', label: 'Reports', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const location = useLocation();

  const content = (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-300">
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          {!collapsed && (
            <div className="leading-tight truncate">
              <span className="font-black text-white text-base tracking-wide bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                GRID AI
              </span>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Intelligence SaaS</p>
            </div>
          )}
        </div>

        {/* Mobile close button */}
        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Desktop Collapse Button */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-md shadow-cyan-950/40'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-300'
                }`}
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {item.path === '/alerts' && !collapsed && (
                <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  2
                </span>
              )}
              {item.path === '/recommendations' && !collapsed && (
                <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  AI
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-4 m-2 rounded-xl bg-slate-950/60 border border-slate-800/80 shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-semibold text-slate-300">Neural Engine v2.4</span>
          </div>
          <p className="text-[11px] text-slate-400">Sub-station auto-load balancing active.</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {content}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative w-64 max-w-[80vw] h-full z-10">{content}</div>
        </div>
      )}
    </>
  );
};
