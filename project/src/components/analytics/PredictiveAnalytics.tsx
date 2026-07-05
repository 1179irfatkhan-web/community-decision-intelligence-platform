import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Car,
  Wind,
  Droplets,
  Zap,
  Trash2,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PredictionChart } from '@/components/charts/Charts';
import { generatePredictions, generateHourlyTrafficData } from '@/data/communityData';
import { cn } from '@/utils/helpers';
import type { Prediction } from '@/types';

const predictionIcons = {
  traffic: Car,
  air_quality: Wind,
  water: Droplets,
  energy: Zap,
  waste: Trash2,
  hospital: Building2,
};

const predictionColors = {
  traffic: { bg: 'bg-primary-100 dark:bg-primary-900/30', icon: 'text-primary-600 dark:text-primary-400', gradient: 'from-primary-500 to-primary-600' },
  air_quality: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', icon: 'text-yellow-600 dark:text-yellow-400', gradient: 'from-yellow-500 to-yellow-600' },
  water: { bg: 'bg-blue-100 dark:bg-blue-900/30', icon: 'text-blue-600 dark:text-blue-400', gradient: 'from-blue-500 to-blue-600' },
  energy: { bg: 'bg-accent-100 dark:bg-accent-900/30', icon: 'text-accent-600 dark:text-accent-400', gradient: 'from-accent-500 to-accent-600' },
  waste: { bg: 'bg-orange-100 dark:bg-orange-900/30', icon: 'text-orange-600 dark:text-orange-400', gradient: 'from-orange-500 to-orange-600' },
  hospital: { bg: 'bg-red-100 dark:bg-red-900/30', icon: 'text-red-600 dark:text-red-400', gradient: 'from-red-500 to-red-600' },
};

export const PredictiveAnalytics: React.FC = () => {
  const predictions = useMemo(() => generatePredictions(), []);
  const hourlyTraffic = useMemo(() => generateHourlyTrafficData(24), []);
  const [selectedType, setSelectedType] = useState<Prediction['type'] | 'all'>('all');

  const filteredPredictions = selectedType === 'all'
    ? predictions
    : predictions.filter((p) => p.type === selectedType);

  const trafficChartData = {
    labels: hourlyTraffic.slice(0, 18).map((d) => new Date(d.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })),
    datasets: [
      {
        label: 'Traffic Volume',
        data: hourlyTraffic.slice(0, 18).map((d) => d.volume),
        borderColor: '#3b82f6',
        backgroundColor: 'transparent',
        tension: 0.4,
      },
    ],
  };

  const predictedValues = [48500, 49200, 51000, 52500, 50800, 49500, 48000];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5" />;
      case 'down':
        return <TrendingDown className="w-5 h-5" />;
      default:
        return <Minus className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Predictive Analytics
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            AI-powered forecasts for community resources and infrastructure
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedType === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedType('all')}
          >
            All
          </Button>
          {predictions.map((p) => (
            <Button
              key={p.type}
              variant={selectedType === p.type ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedType(p.type)}
            >
              {p.type.replace('_', ' ').charAt(0).toUpperCase() + p.type.replace('_', ' ').slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Main Traffic Chart */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Traffic Volume Forecast</CardTitle>
            <Badge variant="info">Next 8 Hours</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <PredictionChart data={trafficChartData} height={320} predictions={predictedValues} />
        </CardContent>
      </Card>

      {/* Prediction Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPredictions.map((prediction, index) => {
          const Icon = predictionIcons[prediction.type] || Car;
          const colors = predictionColors[prediction.type] || predictionColors.traffic;

          return (
            <motion.div
              key={prediction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn('p-3 rounded-xl', colors.bg)}>
                    <Icon className={cn('w-6 h-6', colors.icon)} />
                  </div>
                  <div className={cn(
                    'flex items-center gap-1 px-2 py-1 rounded-full text-sm',
                    prediction.trend === 'up' && 'text-green-600 bg-green-100 dark:bg-green-900/30',
                    prediction.trend === 'down' && 'text-red-600 bg-red-100 dark:bg-red-900/30',
                    prediction.trend === 'stable' && 'text-secondary-600 bg-secondary-100 dark:bg-secondary-700'
                  )}>
                    {prediction.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {getTrendIcon(prediction.trend)}
                  </div>
                </div>

                <h3 className="font-semibold text-secondary-900 dark:text-white mb-2">
                  {prediction.title}
                </h3>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-secondary-900 dark:text-white">
                    {prediction.prediction.toLocaleString()}
                  </span>
                  <span className="text-secondary-500 dark:text-secondary-400">
                    {prediction.type === 'air_quality' ? 'AQI' :
                     prediction.type === 'hospital' ? '%' :
                     prediction.type === 'energy' || prediction.type === 'water' ? 'units' : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                    <div
                      className={cn('h-2 rounded-full bg-gradient-to-r', colors.gradient)}
                      style={{ width: `${prediction.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm text-secondary-500">
                    {prediction.confidence}% confidence
                  </span>
                </div>

                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  {prediction.details}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Growing Metrics</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">4</p>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30">
              <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Declining Metrics</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">1</p>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
              <Minus className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Stable Metrics</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">1</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
