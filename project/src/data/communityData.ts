import type {
  TrafficData,
  PollutionData,
  EnergyData,
  WaterData,
  Complaint,
  Prediction,
  Recommendation
} from '../types';

const generatePastDates = (days: number): string[] => {
  const dates: string[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString());
  }
  return dates;
};

const generateHourlyTimestamps = (hours: number): string[] => {
  const timestamps: string[] = [];
  const now = new Date();
  for (let i = hours - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setHours(date.getHours() - i);
    timestamps.push(date.toISOString());
  }
  return timestamps;
};

const randomInRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

const randomVariation = (base: number, variance: number): number => {
  return Math.max(0, base + (Math.random() - 0.5) * 2 * variance);
};

export const generateTrafficData = (days: number = 30): TrafficData[] => {
  const dates = generatePastDates(days);
  const trafficPatterns = [0.6, 0.7, 0.8, 0.9, 0.95, 0.85, 0.65, 0.75, 0.85, 0.9, 0.85, 0.75, 0.7, 0.75, 0.8, 0.85, 0.95, 0.98, 0.9, 0.85, 0.75, 0.65, 0.55, 0.45];

  return dates.map((date, dayIndex) => {
    const dayOfWeek = new Date(date).getDay();
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1;

    return {
      timestamp: date,
      volume: Math.round(randomVariation(45000 * weekendFactor, 8000)),
      congestion: Math.min(100, Math.round(randomVariation(trafficPatterns[dayIndex % 24] * 100 * weekendFactor, 15))),
      averageSpeed: Math.round(randomVariation(35, 8))
    };
  });
};

export const generateHourlyTrafficData = (hours: number = 24): TrafficData[] => {
  const timestamps = generateHourlyTimestamps(hours);
  const hourlyPatterns = [28, 32, 38, 52, 78, 85, 92, 88, 75, 68, 62, 58, 55, 58, 65, 72, 88, 95, 82, 65, 48, 38, 32, 28];

  return timestamps.map((timestamp, hour) => ({
    timestamp,
    volume: Math.round(randomVariation(hourlyPatterns[hour] * 600, 2000)),
    congestion: Math.min(100, Math.round(randomVariation(hourlyPatterns[hour], 10))),
    averageSpeed: Math.round(randomVariation(45 - hourlyPatterns[hour] * 0.3, 8))
  }));
};

export const generatePollutionData = (days: number = 30): PollutionData[] => {
  const dates = generatePastDates(days);
  return dates.map((date) => {
    const baseAqi = randomInRange(45, 95);
    return {
      timestamp: date,
      aqi: Math.round(baseAqi),
      pm25: Math.round(randomVariation(baseAqi * 0.35, 8)),
      pm10: Math.round(randomVariation(baseAqi * 0.5, 12)),
      o3: Math.round(randomVariation(35, 15)),
      no2: Math.round(randomVariation(25, 10)),
      co: Math.round(randomVariation(0.8, 0.3) * 10) / 10
    };
  });
};

export const generateEnergyData = (days: number = 30): EnergyData[] => {
  const dates = generatePastDates(days);
  return dates.map((date) => {
    const dayOfWeek = new Date(date).getDay();
    const workdayFactor = (dayOfWeek >= 1 && dayOfWeek <= 5) ? 1.15 : 0.9;

    const baseConsumption = 850 * workdayFactor;
    return {
      timestamp: date,
      consumption: Math.round(randomVariation(baseConsumption, 120)),
      peak: Math.round(randomVariation(baseConsumption * 1.3, 80)),
      renewable: Math.round(randomVariation(baseConsumption * 0.25, 50))
    };
  });
};

export const generateWaterData = (days: number = 30): WaterData[] => {
  const dates = generatePastDates(days);
  return dates.map((date) => {
    const month = new Date(date).getMonth();
    const seasonalFactor = month >= 4 && month <= 8 ? 1.25 : 0.9;

    const baseConsumption = 320 * seasonalFactor;
    return {
      timestamp: date,
      consumption: Math.round(randomVariation(baseConsumption, 40)),
      reservoirLevel: Math.round(randomVariation(72, 12)),
      quality: Math.round(randomVariation(85, 8))
    };
  });
};

export const generateComplaints = (): Complaint[] => {
  const categories = [
    { name: 'Road Infrastructure', department: 'Public Works', issues: ['Pothole on Main Street', 'Damaged sidewalk', 'Road marking faded', 'Bridge maintenance needed'] },
    { name: 'Waste Management', department: 'Sanitation', issues: ['Missed garbage collection', 'Overflowing bins', 'Illegal dumping', 'Recycling facility issues'] },
    { name: 'Water Supply', department: 'Water Authority', issues: ['Low water pressure', 'Water discoloration', 'Pipeline leak', 'Sewer blockage'] },
    { name: 'Power Outage', department: 'Energy Department', issues: ['Transformer failure', 'Street light not working', 'Power fluctuation', 'Electrical hazard'] },
    { name: 'Public Safety', department: 'Police Department', issues: ['Unsafe crosswalk', 'Traffic violation hotspot', 'Street safety concern', 'Public disturbance'] },
    { name: 'Environmental', department: 'Environmental Agency', issues: ['Air quality concern', 'Noise pollution', 'Water contamination', 'Industrial emissions'] },
    { name: 'Public Transport', department: 'Transit Authority', issues: ['Bus delay', 'Route cancellation', 'Station maintenance', 'Accessibility issue'] },
    { name: 'Parks & Recreation', department: 'Parks Department', issues: ['Playground equipment damaged', 'Park lighting issue', 'Trail maintenance', 'Facility closure'] }
  ];

  const priorities: Complaint['priority'][] = ['low', 'medium', 'high', 'critical'];
  const statuses: Complaint['status'][] = ['pending', 'in_progress', 'resolved'];
  const locations = ['Downtown District', 'North Residential Area', 'Industrial Zone', 'Commercial Hub', 'University Campus', 'Medical District', 'Suburban East', 'Riverside'];

  const complaints: Complaint[] = [];
  const dates = generatePastDates(14);

  categories.forEach((category) => {
    category.issues.forEach((issue) => {
      if (Math.random() > 0.5) {
        complaints.push({
          id: Math.random().toString(36).substring(7),
          category: category.name,
          priority: priorities[Math.floor(Math.random() * priorities.length)],
          status: statuses[Math.floor(Math.random() * statuses.length)],
          description: issue,
          location: locations[Math.floor(Math.random() * locations.length)],
          createdAt: dates[Math.floor(Math.random() * dates.length)],
          responsibleDepartment: category.department,
          suggestedAction: `Coordinate with ${category.department} for immediate assessment and remediation`,
          riskLevel: Math.round(Math.random() * 40 + 30)
        });
      }
    });
  });

  return complaints;
};

export const generatePredictions = (): Prediction[] => {
  return [
    {
      id: 'pred-1',
      type: 'traffic',
      title: 'Traffic Volume Prediction',
      prediction: 48000,
      confidence: 89,
      trend: 'up',
      timestamp: new Date().toISOString(),
      details: 'Expected 12% increase during evening rush hour due to scheduled event downtown'
    },
    {
      id: 'pred-2',
      type: 'air_quality',
      title: 'Air Quality Index Forecast',
      prediction: 78,
      confidence: 92,
      trend: 'stable',
      timestamp: new Date().toISOString(),
      details: 'Moderate air quality expected. PM2.5 levels within acceptable range'
    },
    {
      id: 'pred-3',
      type: 'water',
      title: 'Water Demand Forecast',
      prediction: 385,
      confidence: 94,
      trend: 'up',
      timestamp: new Date().toISOString(),
      details: 'Increased demand expected due to rising temperatures'
    },
    {
      id: 'pred-4',
      type: 'energy',
      title: 'Energy Demand Forecast',
      prediction: 920,
      confidence: 91,
      trend: 'up',
      timestamp: new Date().toISOString(),
      details: 'Peak demand expected between 6-8 PM. Renewable sources at 28%'
    },
    {
      id: 'pred-5',
      type: 'waste',
      title: 'Waste Collection Volume',
      prediction: 450,
      confidence: 87,
      trend: 'stable',
      timestamp: new Date().toISOString(),
      details: 'Collection routes optimized. Downtown area requires additional pickup'
    },
    {
      id: 'pred-6',
      type: 'hospital',
      title: 'Hospital Occupancy Rate',
      prediction: 82,
      confidence: 88,
      trend: 'up',
      timestamp: new Date().toISOString(),
      details: 'Emergency department at 85% capacity. Respiratory cases trending up'
    }
  ];
};

export const generateRecommendations = (): Recommendation[] => {
  return [
    {
      id: 'rec-1',
      title: 'Increase Public Transit Frequency',
      description: 'Add 15% more buses on Routes 12, 15, and 23 during peak hours to reduce traffic congestion and improve commuter experience.',
      priority: 'high',
      category: 'Transportation',
      impact: 'Reduce average commute time by 8 minutes, decrease road congestion by 12%',
      effort: 'medium',
      estimatedImprovement: 15
    },
    {
      id: 'rec-2',
      title: 'Expand Green Spaces',
      description: 'Convert 3 underutilized lots into community parks with native vegetation to improve air quality and provide recreational areas.',
      priority: 'high',
      category: 'Environment',
      impact: 'Improve air quality by reducing PM2.5 by 5%, increase community well-being score',
      effort: 'high',
      estimatedImprovement: 12
    },
    {
      id: 'rec-3',
      title: 'Deploy Smart Street Lighting',
      description: 'Upgrade 45% of street lights to LED with motion sensors to reduce energy consumption and improve public safety.',
      priority: 'medium',
      category: 'Infrastructure',
      impact: 'Reduce energy usage by 25%, improve security incident response time',
      effort: 'medium',
      estimatedImprovement: 18
    },
    {
      id: 'rec-4',
      title: 'Improve Waste Collection Routes',
      description: 'Implement AI-optimized routing for waste collection vehicles to reduce fuel consumption and improve service coverage.',
      priority: 'high',
      category: 'Sanitation',
      impact: 'Reduce fuel costs by 18%, improve collection efficiency by 25%',
      effort: 'low',
      estimatedImprovement: 20
    },
    {
      id: 'rec-5',
      title: 'Emergency Response Optimization',
      description: 'Pre-position emergency medical teams based on predictive analytics during high-risk periods. Establish 2 additional first-aid stations.',
      priority: 'critical',
      category: 'Public Safety',
      impact: 'Reduce emergency response time by 3 minutes, save estimated 45 lives annually',
      effort: 'medium',
      estimatedImprovement: 25
    },
    {
      id: 'rec-6',
      title: 'Water Conservation Initiative',
      description: 'Deploy smart water meters and launch public awareness campaign to reduce residential water consumption.',
      priority: 'medium',
      category: 'Water',
      impact: 'Reduce water consumption by 15%, save $2.8M annually in treatment costs',
      effort: 'medium',
      estimatedImprovement: 14
    },
    {
      id: 'rec-7',
      title: 'Solar Panel Incentive Program',
      description: 'Launch subsidized solar panel installation program for commercial buildings to increase renewable energy adoption.',
      priority: 'medium',
      category: 'Energy',
      impact: 'Increase renewable energy share to 35%, reduce carbon emissions by 12%',
      effort: 'high',
      estimatedImprovement: 16
    },
    {
      id: 'rec-8',
      title: 'Pedestrian Safety Improvements',
      description: 'Install smart crosswalk signals and extend pedestrian crossing times at high-traffic intersections.',
      priority: 'high',
      category: 'Public Safety',
      impact: 'Reduce pedestrian incidents by 40%, improve walkability score',
      effort: 'low',
      estimatedImprovement: 22
    }
  ];
};

export const dashboardMetrics = {
  communityHealthScore: 78,
  trafficIndex: 65,
  pollutionLevel: 72,
  wasteManagementScore: 81,
  energyUsage: 847,
  waterConsumption: 342,
  emergencyAlerts: 3,
  citizenSatisfaction: 82
};

export const recentActivities = [
  { id: 'act-1', type: 'alert', message: 'Air quality dropped to unhealthy levels in Industrial Zone', timestamp: new Date(Date.now() - 15 * 60000).toISOString() },
  { id: 'act-2', type: 'resolved', message: 'Water pipeline leak repaired on Oak Street', timestamp: new Date(Date.now() - 45 * 60000).toISOString() },
  { id: 'act-3', type: 'prediction', message: 'Traffic surge predicted for downtown event', timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 'act-4', type: 'info', message: 'New recycling program launched in District 5', timestamp: new Date(Date.now() - 4 * 3600000).toISOString() },
  { id: 'act-5', type: 'alert', message: 'Power restoration completed in North Residential', timestamp: new Date(Date.now() - 6 * 3600000).toISOString() },
  { id: 'act-6', type: 'resolved', message: 'Pothole repair completed on Highway 7', timestamp: new Date(Date.now() - 8 * 3600000).toISOString() },
  { id: 'act-7', type: 'prediction', message: 'High water demand forecast for weekend', timestamp: new Date(Date.now() - 12 * 3600000).toISOString() },
  { id: 'act-8', type: 'info', message: 'Community health score updated: 78/100', timestamp: new Date(Date.now() - 24 * 3600000).toISOString() }
];

export const complaintCategories = [
  'Road Infrastructure',
  'Waste Management',
  'Water Supply',
  'Power Outage',
  'Public Safety',
  'Environmental',
  'Public Transport',
  'Parks & Recreation',
  'Noise Complaint',
  'Building Safety'
];
