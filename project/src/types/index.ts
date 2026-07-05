export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface DashboardMetrics {
  communityHealthScore: number;
  trafficIndex: number;
  pollutionLevel: number;
  wasteManagementScore: number;
  energyUsage: number;
  waterConsumption: number;
  emergencyAlerts: number;
  citizenSatisfaction: number;
}

export interface TrafficData {
  timestamp: string;
  volume: number;
  congestion: number;
  averageSpeed: number;
}

export interface PollutionData {
  timestamp: string;
  aqi: number;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  co: number;
}

export interface EnergyData {
  timestamp: string;
  consumption: number;
  peak: number;
  renewable: number;
}

export interface WaterData {
  timestamp: string;
  consumption: number;
  reservoirLevel: number;
  quality: number;
}

export interface Complaint {
  id: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'resolved';
  description: string;
  location: string;
  createdAt: string;
  image?: string;
  responsibleDepartment: string;
  suggestedAction: string;
  riskLevel: number;
}

export interface Prediction {
  id: string;
  type: 'traffic' | 'air_quality' | 'water' | 'energy' | 'waste' | 'hospital';
  title: string;
  prediction: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
  timestamp: string;
  details: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  impact: string;
  effort: 'low' | 'medium' | 'high';
  estimatedImprovement: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  analysis?: AIAnalysis;
}

export interface AIAnalysis {
  summary: string;
  analysis: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
  actionPlan: string[];
  confidence: number;
}

export interface ThemeMode {
  isDark: boolean;
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  geminiApiKey: string;
  notifications: boolean;
  language: string;
}

export type ChartData = {
  labels: string[];
  datasets: {
    label?: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    borderWidth?: number;
    fill?: boolean;
    tension?: number;
  }[];
};
