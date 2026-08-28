import React, { useState, useEffect } from 'react';
import { useGridData } from '../../context/GridDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  Bell,
  Sun,
  Moon,
  CloudSun,
  Menu,
  Clock,
  RefreshCw,
  LogOut,
  User as UserIcon,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface TopNavbarProps {
  onOpenMobileMenu: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenMobileMenu }) => {
  const { grid, weather, connectionStatus, lastUpdated, reconnectStream } = useGridData();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const [currentTime, setCurrentTime] = useState<string>(new Date().toLocaleTimeString());
  const [currentDate, setCurrentDate] = useState<string>(new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }));
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
      setCurrentDate(now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const connectionBadge = () => {
    if (connectionStatus === 'live') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Live
        </span>
      );
    }
    if (connectionStatus === 'reconnecting') {
      return (
        <button
          onClick={reconnectStream}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
        >
          <RefreshCw className="w-3 h-3 animate-spin" />
          Reconnecting
        </button>
      );
    }
    return (
      <button
        onClick={reconnectStream}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 transition-colors"
      >
        <span className="w-2 h-2 rounded-full bg-rose-400"></span>
        Offline (Retry)
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Toggle & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="hidden sm:block">
          <h1 className="font-bold text-slate-100 text-sm lg:text-base tracking-tight truncate">
            AI Smart Grid Intelligence Platform
          </h1>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              {currentDate} • {currentTime}
            </span>
            <span className="text-slate-600">•</span>
            <span>Updated: {lastUpdated}</span>
          </div>
        </div>
      </div>

      {/* Center / Status Chips */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Grid Status Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
          <span className="text-slate-400 font-medium">Grid Status:</span>
          <StatusBadge status={grid.status} size="sm" />
        </div>

        {/* Live Connection Badge */}
        <div className="flex items-center">{connectionBadge()}</div>

        {/* Weather Quick Widget */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300">
          <CloudSun className="w-4 h-4 text-amber-400" />
          <span className="font-semibold">{weather.temperatureC}°C</span>
          <span className="text-slate-400">({weather.condition})</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-300" />}
        </button>

        {/* Notifications Icon & Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 text-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <span className="font-semibold text-sm">Notifications</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold">2 Critical</span>
              </div>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs">
                  <p className="font-semibold text-rose-400">Transformer TR-103-C Overloading</p>
                  <p className="text-slate-400 mt-0.5">Operating at 92% capacity limit.</p>
                  <span className="text-[10px] text-slate-500 mt-1 block">12 mins ago</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs">
                  <p className="font-semibold text-amber-400">Weather Advisory Issued</p>
                  <p className="text-slate-400 mt-0.5">Ambient temperature exceeds 34°C.</p>
                  <span className="text-[10px] text-slate-500 mt-1 block">30 mins ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center font-bold text-xs text-white overflow-hidden">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-4 h-4" />
              )}
            </div>
            <div className="hidden xl:block text-left text-xs leading-tight">
              <p className="font-semibold text-slate-200">{user?.name || 'Engineer'}</p>
              <p className="text-slate-400">{user?.role || 'Grid Engineer'}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden xl:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 z-50 text-slate-200 text-xs space-y-2">
              <div className="p-2 bg-slate-800/60 rounded-xl">
                <p className="font-bold text-white text-sm">{user?.name}</p>
                <p className="text-slate-400 truncate">{user?.email}</p>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 mt-1">
                  <ShieldCheck className="w-3 h-3" /> Authenticated Role: {user?.role}
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 p-2 rounded-xl hover:bg-rose-500/10 text-rose-400 font-semibold transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
