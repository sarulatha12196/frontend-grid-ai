import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { GridDataProvider } from './context/GridDataContext';
import { ToastProvider } from './hooks/useToast';

import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './pages/auth/ProtectedRoute';

import { Dashboard } from './pages/Dashboard';
import { GridOverview } from './pages/GridOverview';
import { LiveMonitoring } from './pages/LiveMonitoring';
import { DataInput } from './pages/DataInput';
import { EnergyConsumption } from './pages/EnergyConsumption';
import { LoadForecast } from './pages/LoadForecast';
import { FaultDetection } from './pages/FaultDetection';
import { RiskAnalysis } from './pages/RiskAnalysis';
import { WeatherMonitoring } from './pages/WeatherMonitoring';
import { RenewableEnergy } from './pages/RenewableEnergy';
import { Alerts } from './pages/Alerts';
import { Recommendations } from './pages/Recommendations';
import { Reports } from './pages/Reports';
import { SettingsPage } from './pages/Settings';

import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <GridDataProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Protected Application Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/grid-overview" element={<GridOverview />} />
                    <Route path="/live-monitoring" element={<LiveMonitoring />} />
                    <Route path="/data-input" element={<DataInput />} />
                    <Route path="/energy-consumption" element={<EnergyConsumption />} />
                    <Route path="/load-forecast" element={<LoadForecast />} />
                    <Route path="/fault-detection" element={<FaultDetection />} />
                    <Route path="/risk-analysis" element={<RiskAnalysis />} />
                    <Route path="/weather-monitoring" element={<WeatherMonitoring />} />
                    <Route path="/renewable-energy" element={<RenewableEnergy />} />
                    <Route path="/alerts" element={<Alerts />} />
                    <Route path="/recommendations" element={<Recommendations />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/settings" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Fallback wildcard */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </GridDataProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
