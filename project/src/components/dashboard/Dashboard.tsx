import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Car,
  Wind,
  Trash2,
  Zap,
  Droplets,
  AlertTriangle,
  Smile,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { MetricCard } from '@/components/cards/MetricCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TrafficChart, PollutionChart, EnergyChart, WaterChart, CategoryChart } from '@/components/charts/Charts';
import {
  generateTrafficData,
  generatePollutionData,
  generateEnergyData,
  generateWaterData,
  dashboardMetrics,
  recentActivities,
} from '@/data/communityData';
import { getRelativeTime, cn } from '@/utils/helpers';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export const Dashboard: React.FC = () => {
  const trafficData = useMemo(() => generateTrafficData(14), []);
  const pollutionData = useMemo(() => generatePollutionData(14), []);
  const energyData = useMemo(() => generateEnergyData(14), []);
  const waterData = useMemo(() => generateWaterData(14), []);

  const trafficChartData = {
    labels: trafficData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Traffic Volume',
        data: trafficData.map((d) => d.volume),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.08)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pollutionChartData = {
    labels: pollutionData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'AQI',
        data: pollutionData.map((d) => d.aqi),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const energyChartData = {
    labels: energyData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Consumption (MW)',
        data: energyData.map((d) => d.consumption),
        backgroundColor: '#3b82f6',
        borderRadius: 6,
      },
      {
        label: 'Renewable (MW)',
        data: energyData.map((d) => d.renewable),
        backgroundColor: '#10b981',
        borderRadius: 6,
      },
    ],
  };

  const waterChartData = {
    labels: waterData.map((d) => new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Consumption (ML)',
        data: waterData.map((d) => d.consumption),
        borderColor: '#3b82f6',
        tension: 0.4,
      },
      {
        label: 'Reservoir Level (%)',
        data: waterData.map((d) => d.reservoirLevel),
        borderColor: '#6366f1',
        tension: 0.4,
      },
    ],
  };

  const categoryData = {
    labels: ['Road', 'Waste', 'Water', 'Power', 'Safety', 'Transport'],
    datasets: [
      {
        data: [12, 8, 5, 7, 4, 6],
        backgroundColor: ['#3b82f6', '#f59e0b', '#6366f1', '#ef4444', '#10b981', '#8b5cf6'],
        borderWidth: 0,
      },
    ],
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'resolved':
        return <Activity className="w-4 h-4 text-emerald-500" />;
      case 'prediction':
        return <ArrowUpRight className="w-4 h-4 text-primary-500" />;
      default:
        return <Activity className="w-4 h-4 text-secondary-400" />;
    }
  };

  const getActivityBg = (type: string) => {
    switch (type) {
      case 'alert':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200/50 dark:border-red-800/30';
      case 'resolved':
        return 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200/50 dark:border-emerald-800/30';
      case 'prediction':
        return 'bg-primary-50 dark:bg-primary-900/20 border-primary-200/50 dark:border-primary-800/30';
      default:
        return 'bg-secondary-50 dark:bg-secondary-800/50 border-secondary-200/50 dark:border-secondary-700/30';
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 md:space-y-8"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white tracking-tight">
              Community Dashboard
            </h1>
            <p className="text-secondary-500 dark:text-secondary-400 mt-1 text-sm md:text-base">
              Real-time overview of community health and infrastructure metrics
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Live Data
            </div>
            <span className="text-secondary-400">Updated just now</span>
          </div>
        </div>
      </motion.div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <MetricCard
          title="Community Health Score"
          value={dashboardMetrics.communityHealthScore}
          unit="/100"
          icon={Heart}
          color="success"
          trend="up"
          trendValue="+3%"
          description="Overall community wellbeing"
          index={0}
        />
        <MetricCard
          title="Traffic Congestion Index"
          value={dashboardMetrics.trafficIndex}
          unit="%"
          icon={Car}
          color="warning"
          trend="down"
          trendValue="-5%"
          description="Current road utilization"
          index={1}
        />
        <MetricCard
          title="Air Quality Index"
          value={dashboardMetrics.pollutionLevel}
          unit=" AQI"
          icon={Wind}
          color="error"
          trend="stable"
          trendValue="0%"
          description="Moderate air quality"
          index={2}
        />
        <MetricCard
          title="Waste Management"
          value={dashboardMetrics.wasteManagementScore}
          unit="%"
          icon={Trash2}
          color="success"
          trend="up"
          trendValue="+8%"
          description="Collection efficiency"
          index={3}
        />
      </div>

      {/* Secondary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <MetricCard
          title="Energy Consumption"
          value={dashboardMetrics.energyUsage}
          unit="MW"
          icon={Zap}
          color="primary"
          trend="down"
          trendValue="-2%"
          description="Grid load"
          index={4}
        />
        <MetricCard
          title="Water Consumption"
          value={dashboardMetrics.waterConsumption}
          unit="ML"
          icon={Droplets}
          color="accent"
          trend="up"
          trendValue="+4%"
          description="Daily usage"
          index={5}
        />
        <MetricCard
          title="Active Alert Count"
          value={dashboardMetrics.emergencyAlerts}
          unit=""
          icon={AlertTriangle}
          color="error"
          description="Immediate attention"
          index={6}
        />
        <MetricCard
          title="Citizen Satisfaction"
          value={dashboardMetrics.citizenSatisfaction}
          unit="%"
          icon={Smile}
          color="success"
          trend="up"
          trendValue="+5%"
          description="Service approval"
          index={7}
        />
      </div>

      {/* Charts Grid - Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
        <motion.div variants={itemVariants}>
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Traffic Trends</CardTitle>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-0.5">14-day volume analysis</p>
                </div>
                <Badge variant="info" size="sm">Live</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <TrafficChart data={trafficChartData} height={260} />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Air Quality Index</CardTitle>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-0.5">14-day AQI monitoring</p>
                </div>
                <Badge variant="warning" size="sm">Moderate</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <PollutionChart data={pollutionChartData} height={260} />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Grid - Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Energy Consumption</CardTitle>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-0.5">Total vs Renewable breakdown</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="text-secondary-500">Total</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-secondary-500">Renewable</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <EnergyChart data={energyChartData} height={240} />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Complaints</CardTitle>
                <Badge variant="info" size="sm">By Type</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <CategoryChart data={categoryData} height={240} />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Grid - Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Water Infrastructure</CardTitle>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-0.5">Consumption and reservoir levels</p>
                </div>
                <Badge variant="success" size="sm">Optimal</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <WaterChart data={waterChartData} height={240} />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card padding="lg" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Activity</CardTitle>
                <span className="text-xs text-secondary-400">Last 24h</span>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded-xl border transition-colors',
                      getActivityBg(activity.type)
                    )}
                  >
                    <div className="p-1.5 rounded-lg bg-white dark:bg-secondary-800">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-secondary-700 dark:text-secondary-200 font-medium leading-snug">
                        {activity.message}
                      </p>
                      <p className="text-xs text-secondary-400 mt-0.5">
                        {getRelativeTime(activity.timestamp)}
                      </p>
                    </div>
                    {activity.type === 'alert' && (
                      <Badge variant="error" size="sm" className="flex-shrink-0">Alert</Badge>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};
