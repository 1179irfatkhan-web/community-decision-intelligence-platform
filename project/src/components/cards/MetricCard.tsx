import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface MetricCardProps {
  title: string;
  value: number | string;
  unit?: string;
  icon: LucideIcon;
  color: 'primary' | 'success' | 'warning' | 'error' | 'accent';
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  description?: string;
  delay?: number;
  index?: number;
}

const colorStyles = {
  primary: {
    gradient: 'from-blue-500 to-blue-600',
    shadow: 'shadow-blue-500/20',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-900/30',
    iconLight: 'text-blue-600',
    iconDark: 'dark:text-blue-400',
  },
  success: {
    gradient: 'from-emerald-500 to-green-600',
    shadow: 'shadow-emerald-500/20',
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-900/30',
    iconLight: 'text-emerald-600',
    iconDark: 'dark:text-emerald-400',
  },
  warning: {
    gradient: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/20',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-900/30',
    iconLight: 'text-amber-600',
    iconDark: 'dark:text-amber-400',
  },
  error: {
    gradient: 'from-red-500 to-rose-500',
    shadow: 'shadow-red-500/20',
    bgLight: 'bg-red-50',
    bgDark: 'dark:bg-red-900/30',
    iconLight: 'text-red-600',
    iconDark: 'dark:text-red-400',
  },
  accent: {
    gradient: 'from-teal-500 to-cyan-500',
    shadow: 'shadow-teal-500/20',
    bgLight: 'bg-teal-50',
    bgDark: 'dark:bg-teal-900/30',
    iconLight: 'text-teal-600',
    iconDark: 'dark:text-teal-400',
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  color,
  trend,
  trendValue,
  description,
  delay = 0,
  index = 0,
}) => {
  const styles = colorStyles[color];
  const IconComponent = Icon as React.ComponentType<{ className?: string }>;

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />;
      case 'down':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
    if (trend === 'down') return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20';
    return 'text-secondary-500 bg-secondary-100 dark:bg-secondary-800';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay || index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-secondary-800/60 border border-secondary-200/50 dark:border-secondary-700/30 p-5 md:p-6 shadow-premium hover:shadow-premium-lg transition-all duration-300">
        {/* Background accent */}
        <div className={cn(
          'absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl',
          styles.bgLight,
          styles.bgDark
        )} />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className={cn(
              'p-3 rounded-xl transition-transform duration-300 group-hover:scale-110',
              styles.bgLight,
              styles.bgDark
            )}>
              <IconComponent className={cn('w-5 h-5', styles.iconLight, styles.iconDark)} />
            </div>
            {trend && trendValue && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + 0.1 || index * 0.05 + 0.1 }}
                className={cn('flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium', getTrendColor())}
              >
                {getTrendIcon()}
                <span>{trendValue}</span>
              </motion.div>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white tracking-tight">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </span>
              {unit && (
                <span className="text-lg text-secondary-500 dark:text-secondary-400 font-medium">
                  {unit}
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
              {title}
            </p>
            {description && (
              <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-1">
                {description}
              </p>
            )}
          </div>

          {/* Progress indicator bar */}
          <div className="mt-4 h-1 bg-secondary-100 dark:bg-secondary-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(typeof value === 'number' ? value : 0, 100)}%` }}
              transition={{ delay: delay + 0.2 || index * 0.05 + 0.2, duration: 0.8, ease: 'easeOut' }}
              className={cn('h-full rounded-full bg-gradient-to-r', styles.gradient)}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
