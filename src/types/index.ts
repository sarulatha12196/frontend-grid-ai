export type ConnectionStatus = 'live' | 'reconnecting' | 'offline';
export type GridHealthStatus = 'Healthy' | 'Warning' | 'Critical';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical' | 'Information';
export type FaultType = 
  | 'Overheating' 
  | 'Overloading' 
  | 'Voltage Abnormality' 
  | 'Frequency Abnormality' 
  | 'Transformer Fault' 
  | 'Line Fault';

export interface GridData {
  id: string;
  name: string;
  healthScore: number; // 0-100
  status: GridHealthStatus;
  capacityMW: number;
  currentDemandMW: number;
  availableCapacityMW: number;
  totalSubstations: number;
  totalTransformers: number;
  activeFaultsCount: number;
  renewableContributionPercent: number;
  voltageKV: number;
  frequencyHz: number;
  activePowerMW: number;
  reactivePowerMVAR: number;
  powerFactor: number;
  lastUpdated: string;
}

export interface Substation {
  id: string;
  name: string;
  region: string;
  capacityMW: number;
  currentLoadMW: number;
  transformersCount: number;
  status: 'Operational' | 'Warning' | 'Maintenance' | 'Offline';
  voltageKV: number;
  healthScore: number;
}

export interface Transformer {
  id: string;
  substationId: string;
  substationName: string;
  capacityKVA: number;
  currentLoadKW: number;
  loadPercentage: number;
  voltageV: number;
  currentA: number;
  temperatureC: number;
  oilTemperatureC: number;
  status: 'Normal' | 'Overloaded' | 'Overheating' | 'Critical' | 'Offline';
  faultProbability: number; // 0 - 100
  lastMaintenance: string;
  timestamp: string;
}

export interface MonitoringData {
  timestamp: string;
  voltageV: number;
  currentA: number;
  frequencyHz: number;
  activePowerMW: number;
  reactivePowerMVAR: number;
  powerFactor: number;
  loadMW: number;
  loadPercentage: number;
  energyConsumptionMWh: number;
  renewableGenerationMW: number;
  transformerStatus: 'Normal' | 'Warning' | 'Critical';
  gridHealthScore: number;
}

export interface EnergyData {
  timestamp: string;
  currentConsumptionMWh: number;
  dailyConsumptionMWh: number;
  weeklyConsumptionMWh: number;
  monthlyConsumptionMWh: number;
  peakConsumptionMW: number;
  offPeakConsumptionMW: number;
  trendPercentage: number;
  hourlyHistory: Array<{ hour: string; consumption: number; load: number }>;
  dailyHistory: Array<{ date: string; consumption: number; peak: number }>;
  weeklyHistory: Array<{ week: string; consumption: number }>;
  monthlyHistory: Array<{ month: string; consumption: number }>;
}

export interface ForecastDataPoint {
  time: string;
  historicalLoadMW?: number;
  currentLoadMW?: number;
  predictedLoadMW: number;
  upperBoundMW?: number;
  lowerBoundMW?: number;
}

export interface ForecastData {
  timestamp: string;
  currentLoadMW: number;
  predictedLoadMW: number;
  peakLoadMW: number;
  peakTime: string;
  minLoadMW: number;
  minTime: string;
  confidenceScore: number; // 0-100
  forecastTimeHorizon: '24h' | '7d' | '30d';
  points: ForecastDataPoint[];
}

export interface Fault {
  id: string;
  equipmentId: string;
  equipmentType: 'Transformer' | 'Substation' | 'Transmission Line' | 'Inverter' | 'Grid Bus';
  faultType: FaultType;
  severity: RiskLevel;
  probability: number; // percentage
  detectionTime: string;
  confidence: number; // percentage
  recommendedAction: string;
  status: 'Active' | 'Investigating' | 'Resolved';
}

export interface RiskFactor {
  category: string;
  score: number; // 0 - 100
  level: RiskLevel;
  description: string;
}

export interface RiskAnalysis {
  overallScore: number;
  overallLevel: RiskLevel;
  gridRisk: number;
  transformerRisk: number;
  voltageRisk: number;
  frequencyRisk: number;
  weatherRisk: number;
  loadRisk: number;
  factors: RiskFactor[];
  aiExplanations: string[];
}

export interface WeatherData {
  temperatureC: number;
  feelsLikeC: number;
  humidityPercent: number;
  windSpeedKmh: number;
  windDirection: string;
  rainfallMm: number;
  cloudCoveragePercent: number;
  pressureHpa: number;
  visibilityKm: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy' | 'Thunderstorm' | 'Extreme Heat' | 'High Wind';
  rainProbabilityPercent: number;
  weatherRiskLevel: 'Normal' | 'Watch' | 'Warning' | 'Critical';
  lastUpdated: string;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  rainProbability: number;
}

export interface DailyForecast {
  day: string;
  highTemp: number;
  lowTemp: number;
  condition: string;
  rainProbability: number;
  windSpeed: number;
}

export interface WeatherForecast {
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export interface WeatherAlert {
  id: string;
  type: 'Heavy Rain' | 'High Wind' | 'Extreme Temperature' | 'Storm' | 'Lightning' | 'Flood Risk';
  severity: RiskLevel;
  title: string;
  description: string;
  affectedRegions: string[];
  startTime: string;
  endTime: string;
}

export interface WeatherImpact {
  electricityDemandMultiplier: number;
  loadForecastAdjustmentPercent: number;
  solarGenerationEfficiencyPercent: number;
  windGenerationFactorPercent: number;
  transformerTempOffsetC: number;
  equipmentFaultRiskIncreasePercent: number;
  powerOutageProbabilityPercent: number;
  gridStabilityIndex: number; // 0 - 100
}

export interface RenewableData {
  solarGenerationMW: number;
  solarCapacityMW: number;
  windGenerationMW: number;
  windCapacityMW: number;
  batteryStorageMWh: number;
  batteryCapacityMWh: number;
  batteryStateOfChargePercent: number;
  totalRenewableCapacityMW: number;
  totalCurrentGenerationMW: number;
  renewableContributionPercent: number;
  generationTrends: Array<{
    time: string;
    solar: number;
    wind: number;
    battery: number;
    total: number;
  }>;
}

export interface Alert {
  id: string;
  category: SeverityLevel;
  type: string;
  gridEquipmentId: string;
  description: string;
  riskLevel: RiskLevel;
  timestamp: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
  recommendedAction: string;
}

export interface Recommendation {
  id: string;
  recommendation: string;
  reason: string;
  expectedImpact: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  confidenceScore: number;
  category: 'Grid Operations' | 'Maintenance' | 'Renewable Dispatch' | 'Load Balancing';
  timestamp: string;
  status: 'Pending' | 'Applied' | 'Dismissed';
}

export interface Report {
  id: string;
  title: string;
  category: 'Energy Consumption' | 'Load' | 'Fault' | 'Alerts' | 'AI Predictions' | 'Renewable Energy' | 'Weather Impact' | 'Grid Health';
  dateRange: string;
  generatedAt: string;
  format: 'CSV' | 'PDF' | 'JSON';
  summary: string;
  metricsCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Grid Engineer' | 'Operator' | 'Admin' | 'Analyst';
  avatarUrl?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface GridFormData {
  gridId: string;
  voltageKV: number;
  currentA: number;
  frequencyHz: number;
  activePowerMW: number;
  reactivePowerMVAR: number;
  powerFactor: number;
  loadMW: number;
  energyConsumptionMWh: number;
  temperatureC: number;
  timestamp: string;
}

export interface TransformerFormData {
  transformerId: string;
  voltageV: number;
  currentA: number;
  temperatureC: number;
  oilTemperatureC: number;
  loadKW: number;
  status: string;
  timestamp: string;
}

export interface RenewableFormData {
  solarGenerationMW: number;
  windGenerationMW: number;
  batteryStorageMWh: number;
  renewableCapacityMW: number;
  currentGenerationMW: number;
  timestamp: string;
}
