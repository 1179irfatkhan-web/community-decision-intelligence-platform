import React, { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Printer,
  Heart,
  Car,
  Wind,
  Trash2,
  Zap,
  Droplets,
  AlertTriangle,
  Smile,
  TrendingUp,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CircularProgress } from '@/components/ui/Progress';
import { TrafficChart, PollutionChart, EnergyChart } from '@/components/charts/Charts';
import {
  generateTrafficData,
  generatePollutionData,
  generateEnergyData,
  generatePredictions,
  generateRecommendations,
  dashboardMetrics,
  recentActivities,
} from '@/data/communityData';
import { formatDate, getRelativeTime, cn } from '@/utils/helpers';

export const Reports: React.FC = () => {
  const reportRef = useRef<HTMLDivElement>(null);
  const trafficData = useMemo(() => generateTrafficData(7), []);
  const pollutionData = useMemo(() => generatePollutionData(7), []);
  const energyData = useMemo(() => generateEnergyData(7), []);
  const predictions = useMemo(() => generatePredictions(), []);
  const recommendations = useMemo(() => generateRecommendations(), []);

  const trafficChartData = {
    labels: trafficData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { weekday: 'short' })),
    datasets: [
      {
        label: 'Traffic Volume',
        data: trafficData.map((d) => d.volume),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pollutionChartData = {
    labels: pollutionData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { weekday: 'short' })),
    datasets: [
      {
        label: 'AQI',
        data: pollutionData.map((d) => d.aqi),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const energyChartData = {
    labels: energyData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { weekday: 'short' })),
    datasets: [
      {
        label: 'Consumption (MW)',
        data: energyData.map((d) => d.consumption),
        backgroundColor: '#3b82f6',
      },
      {
        label: 'Renewable (MW)',
        data: energyData.map((d) => d.renewable),
        backgroundColor: '#10b981',
      },
    ],
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert('PDF download would be implemented with a library like html2pdf or jsPDF in production.');
  };

  const metrics = [
    { title: 'Community Health', value: dashboardMetrics.communityHealthScore, icon: Heart, color: 'text-green-500' },
    { title: 'Traffic Index', value: dashboardMetrics.trafficIndex, icon: Car, color: 'text-yellow-500' },
    { title: 'Pollution Level', value: dashboardMetrics.pollutionLevel, icon: Wind, color: 'text-red-500' },
    { title: 'Waste Management', value: dashboardMetrics.wasteManagementScore, icon: Trash2, color: 'text-green-500' },
    { title: 'Energy Usage', value: dashboardMetrics.energyUsage, icon: Zap, color: 'text-primary-500', unit: 'MW' },
    { title: 'Water Consumption', value: dashboardMetrics.waterConsumption, icon: Droplets, color: 'text-blue-500', unit: 'ML' },
    { title: 'Emergency Alerts', value: dashboardMetrics.emergencyAlerts, icon: AlertTriangle, color: 'text-red-500' },
    { title: 'Citizen Satisfaction', value: dashboardMetrics.citizenSatisfaction, icon: Smile, color: 'text-green-500' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Community Report
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            Generated on {formatDate(new Date().toISOString())}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint} leftIcon={<Printer className="w-4 h-4" />}>
            Print
          </Button>
          <Button onClick={handleDownloadPDF} leftIcon={<Download className="w-4 h-4" />}>
            Download PDF
          </Button>
        </div>
      </div>

      {/* Report Content */}
      <div ref={reportRef} className="space-y-6">
        {/* Executive Summary */}
        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <CardTitle>Executive Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <CircularProgress value={dashboardMetrics.communityHealthScore} size={120} color="success" />
                <p className="mt-3 text-lg font-medium text-secondary-900 dark:text-white">
                  Community Health Score
                </p>
                <p className="text-sm text-secondary-500">Target: 90 / Current: {dashboardMetrics.communityHealthScore}</p>
              </div>

              <div className="text-center">
                <CircularProgress value={dashboardMetrics.citizenSatisfaction} size={120} color="primary" />
                <p className="mt-3 text-lg font-medium text-secondary-900 dark:text-white">
                  Citizen Satisfaction
                </p>
                <p className="text-sm text-secondary-500">Target: 95% / Current: {dashboardMetrics.citizenSatisfaction}%</p>
              </div>

              <div className="text-center">
                <CircularProgress value={85} size={120} color="accent" />
                <p className="mt-3 text-lg font-medium text-secondary-900 dark:text-white">
                  AI Prediction Accuracy
                </p>
                <p className="text-sm text-secondary-500">Average across all models</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <CardTitle>Key Metrics Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div key={index} className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={cn('w-5 h-5', metric.color)} />
                      <span className="text-sm text-secondary-500 dark:text-secondary-400">
                        {metric.title}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-secondary-900 dark:text-white">
                      {metric.value}
                      {metric.unit && <span className="text-sm ml-1">{metric.unit}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:break-inside-avoid">
          <Card padding="lg">
            <CardHeader>
              <CardTitle>Weekly Traffic Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <TrafficChart data={trafficChartData} height={200} />
            </CardContent>
          </Card>

          <Card padding="lg">
            <CardHeader>
              <CardTitle>Air Quality Index</CardTitle>
            </CardHeader>
            <CardContent>
              <PollutionChart data={pollutionChartData} height={200} />
            </CardContent>
          </Card>
        </div>

        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <CardTitle>Energy Consumption Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <EnergyChart data={energyChartData} height={200} />
          </CardContent>
        </Card>

        {/* AI Predictions */}
        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <CardTitle>AI Predictions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {predictions.slice(0, 6).map((pred) => (
                <div key={pred.id} className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary-900 dark:text-white">
                      {pred.title}
                    </span>
                    <Badge variant={pred.confidence > 90 ? 'success' : 'info'} size="sm">
                      {pred.confidence}% conf.
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {pred.prediction.toLocaleString()}
                  </div>
                  <p className="text-xs text-secondary-500 mt-1">{pred.details}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Recommendations */}
        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Recommendations</CardTitle>
              <Badge variant="success">{recommendations.length} actions identified</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.slice(0, 5).map((rec, index) => (
                <div key={rec.id} className="flex items-start gap-4 p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                  <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary-600 dark:text-primary-400">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-secondary-900 dark:text-white">{rec.title}</h4>
                      <Badge
                        variant={rec.priority === 'critical' || rec.priority === 'high' ? 'warning' : 'default'}
                        size="sm"
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">
                      {rec.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                        <TrendingUp className="w-4 h-4" />
                        +{rec.estimatedImprovement}% impact
                      </span>
                      <span className="text-secondary-500">Effort: {rec.effort}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card padding="lg" className="print:break-inside-avoid">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.slice(0, 8).map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 p-2 rounded-lg bg-secondary-50 dark:bg-secondary-700/50">
                  <div className={cn(
                    'w-2 h-2 rounded-full',
                    activity.type === 'alert' && 'bg-red-500',
                    activity.type === 'resolved' && 'bg-green-500',
                    activity.type === 'prediction' && 'bg-primary-500',
                    activity.type === 'info' && 'bg-secondary-500'
                  )} />
                  <span className="flex-1 text-sm text-secondary-700 dark:text-secondary-300">
                    {activity.message}
                  </span>
                  <span className="text-xs text-secondary-500">
                    {getRelativeTime(activity.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center py-6 border-t border-secondary-200 dark:border-secondary-700 print:break-before-page">
          <p className="text-sm text-secondary-500 dark:text-secondary-400">
            This report was generated by the Community Decision Intelligence Platform.
          </p>
          <p className="text-xs text-secondary-400 mt-1">
            Powered by Google Gemini AI | {formatDate(new Date().toISOString())}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
