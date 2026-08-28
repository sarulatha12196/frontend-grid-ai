import React from 'react';
import { AlertOctagon, RefreshCw, WifiOff } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isBackendUnavailable?: boolean;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Connection Error',
  message = 'Unable to fetch smart grid telemetry data.',
  onRetry,
  isBackendUnavailable = false,
}) => (
  <div className="bg-slate-900/60 border border-rose-500/20 rounded-2xl p-10 text-center flex flex-col items-center justify-center">
    <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-400 mb-4 border border-rose-500/30">
      {isBackendUnavailable ? <WifiOff className="w-8 h-8" /> : <AlertOctagon className="w-8 h-8" />}
    </div>
    <h3 className="text-lg font-semibold text-white mb-1">
      {isBackendUnavailable ? 'Waiting for backend connection...' : title}
    </h3>
    <p className="text-slate-400 text-sm max-w-md mb-6">
      {isBackendUnavailable
        ? 'The smart grid backend is currently offline or unreachable. The application will reconnect automatically when available.'
        : message}
    </p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium border border-slate-700 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Retry Connection
      </button>
    )}
  </div>
);
