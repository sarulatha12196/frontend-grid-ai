import React, { useState } from 'react';
import { useToast } from '../hooks/useToast';
import { gridApi } from '../services/gridApi';
import { renewableApi } from '../services/renewableApi';
import { GridFormData, TransformerFormData, RenewableFormData } from '../types';
import { FileSpreadsheet, Send, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';

export const DataInput: React.FC = () => {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<'grid' | 'transformer' | 'renewable'>('grid');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [gridForm, setGridForm] = useState<GridFormData>({
    gridId: 'GRID-ALPHA-9',
    voltageKV: 401.2,
    currentA: 1215.4,
    frequencyHz: 49.98,
    activePowerMW: 842.5,
    reactivePowerMVAR: 124.6,
    powerFactor: 0.96,
    loadMW: 842.5,
    energyConsumptionMWh: 18450.2,
    temperatureC: 34.2,
    timestamp: new Date().toISOString().slice(0, 16),
  });

  const [transformerForm, setTransformerForm] = useState<TransformerFormData>({
    transformerId: 'TR-102-A',
    voltageV: 415.2,
    currentA: 2990,
    temperatureC: 78.4,
    oilTemperatureC: 72.1,
    loadKW: 2150,
    status: 'Overheating',
    timestamp: new Date().toISOString().slice(0, 16),
  });

  const [renewableForm, setRenewableForm] = useState<RenewableFormData>({
    solarGenerationMW: 185.4,
    windGenerationMW: 138.1,
    batteryStorageMWh: 88.5,
    renewableCapacityMW: 450.0,
    currentGenerationMW: 323.5,
    timestamp: new Date().toISOString().slice(0, 16),
  });

  const handleGridSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gridForm.gridId) {
      addToast('error', 'Validation Error', 'Grid ID is required.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await gridApi.submitGridData(gridForm);
      addToast('success', 'Data Saved', res.message);
    } catch (err: any) {
      addToast('error', 'Submission Failed', 'Could not record grid telemetry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTransformerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transformerForm.transformerId) {
      addToast('error', 'Validation Error', 'Transformer ID is required.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await gridApi.submitTransformerData(transformerForm);
      addToast('success', 'Transformer Telemetry Recorded', res.message);
    } catch (err: any) {
      addToast('error', 'Submission Failed', 'Could not record transformer telemetry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRenewableSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await renewableApi.submitRenewableData(renewableForm);
      addToast('success', 'Renewable Data Submitted', res.message);
    } catch (err: any) {
      addToast('error', 'Submission Failed', 'Could not update renewable metrics.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <FileSpreadsheet className="w-8 h-8 text-cyan-400" />
          Smart Grid Telemetry Data Input
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Manual grid sensor calibration and field engineer telemetry entry
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
        <button
          onClick={() => setActiveTab('grid')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${
            activeTab === 'grid'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-950/50'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Grid Telemetry Form
        </button>
        <button
          onClick={() => setActiveTab('transformer')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${
            activeTab === 'transformer'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-950/50'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Transformer Data Form
        </button>
        <button
          onClick={() => setActiveTab('renewable')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${
            activeTab === 'renewable'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-950/50'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Renewable Generation Form
        </button>
      </div>

      {/* Form Container */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 lg:p-8 shadow-xl">
        {/* GRID TELEMETRY FORM */}
        {activeTab === 'grid' && (
          <form onSubmit={handleGridSubmit} className="space-y-6">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white">Grid Zone Telemetry Input</h3>
              <p className="text-xs text-slate-400 mt-1">Submit high-voltage distribution parameters</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Grid ID *</label>
                <input
                  type="text"
                  required
                  value={gridForm.gridId}
                  onChange={(e) => setGridForm({ ...gridForm, gridId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Bus Voltage (kV) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={gridForm.voltageKV}
                  onChange={(e) => setGridForm({ ...gridForm, voltageKV: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Current (A) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={gridForm.currentA}
                  onChange={(e) => setGridForm({ ...gridForm, currentA: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Frequency (Hz) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={gridForm.frequencyHz}
                  onChange={(e) => setGridForm({ ...gridForm, frequencyHz: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Active Power (MW) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={gridForm.activePowerMW}
                  onChange={(e) => setGridForm({ ...gridForm, activePowerMW: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Reactive Power (MVAR) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={gridForm.reactivePowerMVAR}
                  onChange={(e) => setGridForm({ ...gridForm, reactivePowerMVAR: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Power Factor *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.5"
                  max="1.0"
                  required
                  value={gridForm.powerFactor}
                  onChange={(e) => setGridForm({ ...gridForm, powerFactor: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Timestamp *</label>
                <input
                  type="datetime-local"
                  required
                  value={gridForm.timestamp}
                  onChange={(e) => setGridForm({ ...gridForm, timestamp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={() =>
                  setGridForm({
                    gridId: 'GRID-ALPHA-9',
                    voltageKV: 401.2,
                    currentA: 1215.4,
                    frequencyHz: 49.98,
                    activePowerMW: 842.5,
                    reactivePowerMVAR: 124.6,
                    powerFactor: 0.96,
                    loadMW: 842.5,
                    energyConsumptionMWh: 18450.2,
                    temperatureC: 34.2,
                    timestamp: new Date().toISOString().slice(0, 16),
                  })
                }
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> {isSubmitting ? 'Submitting...' : 'Submit Grid Telemetry'}
              </button>
            </div>
          </form>
        )}

        {/* TRANSFORMER DATA FORM */}
        {activeTab === 'transformer' && (
          <form onSubmit={handleTransformerSubmit} className="space-y-6">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white">Transformer Asset Telemetry</h3>
              <p className="text-xs text-slate-400 mt-1">Submit thermal and electrical parameters</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Transformer ID *</label>
                <input
                  type="text"
                  required
                  value={transformerForm.transformerId}
                  onChange={(e) => setTransformerForm({ ...transformerForm, transformerId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Voltage (V) *</label>
                <input
                  type="number"
                  required
                  value={transformerForm.voltageV}
                  onChange={(e) => setTransformerForm({ ...transformerForm, voltageV: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Winding Temp (°C) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={transformerForm.temperatureC}
                  onChange={(e) => setTransformerForm({ ...transformerForm, temperatureC: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Oil Temp (°C) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={transformerForm.oilTemperatureC}
                  onChange={(e) => setTransformerForm({ ...transformerForm, oilTemperatureC: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Status *</label>
                <select
                  value={transformerForm.status}
                  onChange={(e) => setTransformerForm({ ...transformerForm, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Normal">Normal</option>
                  <option value="Overloaded">Overloaded</option>
                  <option value="Overheating">Overheating</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Timestamp *</label>
                <input
                  type="datetime-local"
                  required
                  value={transformerForm.timestamp}
                  onChange={(e) => setTransformerForm({ ...transformerForm, timestamp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-800">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> {isSubmitting ? 'Submitting...' : 'Submit Transformer Data'}
              </button>
            </div>
          </form>
        )}

        {/* RENEWABLE GENERATION FORM */}
        {activeTab === 'renewable' && (
          <form onSubmit={handleRenewableSubmit} className="space-y-6">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white">Renewable Generation Update</h3>
              <p className="text-xs text-slate-400 mt-1">Solar PV, Wind, and Battery Telemetry Input</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Solar Generation (MW) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={renewableForm.solarGenerationMW}
                  onChange={(e) => setRenewableForm({ ...renewableForm, solarGenerationMW: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Wind Generation (MW) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={renewableForm.windGenerationMW}
                  onChange={(e) => setRenewableForm({ ...renewableForm, windGenerationMW: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Battery Storage (MWh) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={renewableForm.batteryStorageMWh}
                  onChange={(e) => setRenewableForm({ ...renewableForm, batteryStorageMWh: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Renewable Capacity (MW) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={renewableForm.renewableCapacityMW}
                  onChange={(e) => setRenewableForm({ ...renewableForm, renewableCapacityMW: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-800">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> {isSubmitting ? 'Submitting...' : 'Submit Renewable Telemetry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
