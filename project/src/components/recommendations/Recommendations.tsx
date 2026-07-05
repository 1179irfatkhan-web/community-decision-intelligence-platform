import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lightbulb,
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronUp,
  Bus,
  Leaf,
  Zap,
  Trash2,
  Shield,
  Droplets,
  Sun,
  ArrowUpRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { generateRecommendations } from '@/data/communityData';
import { cn } from '@/utils/helpers';

const categoryIcons: Record<string, React.ElementType> = {
  Transportation: Bus,
  Environment: Leaf,
  Infrastructure: Zap,
  Sanitation: Trash2,
  'Public Safety': Shield,
  Water: Droplets,
  Energy: Sun,
};

const categoryColors: Record<string, { bg: string; icon: string; gradient: string }> = {
  Transportation: { bg: 'bg-primary-100 dark:bg-primary-900/30', icon: 'text-primary-600 dark:text-primary-400', gradient: 'from-primary-500 to-primary-600' },
  Environment: { bg: 'bg-green-100 dark:bg-green-900/30', icon: 'text-green-600 dark:text-green-400', gradient: 'from-green-500 to-green-600' },
  Infrastructure: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', icon: 'text-yellow-600 dark:text-yellow-400', gradient: 'from-yellow-500 to-yellow-600' },
  Sanitation: { bg: 'bg-orange-100 dark:bg-orange-900/30', icon: 'text-orange-600 dark:text-orange-400', gradient: 'from-orange-500 to-orange-600' },
  'Public Safety': { bg: 'bg-red-100 dark:bg-red-900/30', icon: 'text-red-600 dark:text-red-400', gradient: 'from-red-500 to-red-600' },
  Water: { bg: 'bg-blue-100 dark:bg-blue-900/30', icon: 'text-blue-600 dark:text-blue-400', gradient: 'from-blue-500 to-blue-600' },
  Energy: { bg: 'bg-accent-100 dark:bg-accent-900/30', icon: 'text-accent-600 dark:text-accent-400', gradient: 'from-accent-500 to-accent-600' },
};

const priorityWeights = { critical: 4, high: 3, medium: 2, low: 1 };

export const Recommendations: React.FC = () => {
  const recommendations = useMemo(() => generateRecommendations(), []);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredRecommendations = useMemo(() => {
    let filtered = recommendations;

    if (filter !== 'all') {
      filtered = filtered.filter((r) => r.priority === filter);
    }

    return [...filtered].sort((a, b) => {
      const priorityDiff = priorityWeights[b.priority] - priorityWeights[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.estimatedImprovement - a.estimatedImprovement;
    });
  }, [recommendations, filter]);

  const stats = useMemo(() => {
    const critical = recommendations.filter((r) => r.priority === 'critical').length;
    const high = recommendations.filter((r) => r.priority === 'high').length;
    const totalImprovement = recommendations.reduce((sum, r) => sum + r.estimatedImprovement, 0);
    return { critical, high, totalImprovement: Math.round(totalImprovement / recommendations.length) };
  }, [recommendations]);

  const getPriorityVariant = (priority: string): 'error' | 'warning' | 'success' | 'info' => {
    switch (priority) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'success';
    }
  };

  const getEffortIcon = (effort: string) => {
    switch (effort) {
      case 'high':
        return '●●●';
      case 'medium':
        return '●●○';
      default:
        return '●○○';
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
            AI Recommendations
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            Actionable insights ranked by impact and priority
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'high' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('high')}
          >
            High Priority
          </Button>
          <Button
            variant={filter === 'medium' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('medium')}
          >
            Medium
          </Button>
          <Button
            variant={filter === 'low' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('low')}
          >
            Low
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30">
              <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Critical Actions</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stats.critical}</p>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/30">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">High Priority</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stats.high}</p>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Avg. Impact</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{stats.totalImprovement}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {filteredRecommendations.map((rec, index) => {
          const Icon = categoryIcons[rec.category] || Lightbulb;
          const colors = categoryColors[rec.category] || categoryColors.Infrastructure;
          const isExpanded = expandedId === rec.id;

          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                hover
                padding="none"
                onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                className="overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={cn('p-3 rounded-xl flex-shrink-0', colors.bg)}>
                      <Icon className={cn('w-6 h-6', colors.icon)} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <Badge variant={getPriorityVariant(rec.priority)} size="sm">
                          {rec.priority.toUpperCase()}
                        </Badge>
                        <Badge variant="default" size="sm">
                          {rec.category}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-1">
                        {rec.title}
                      </h3>

                      <p className="text-sm text-secondary-600 dark:text-secondary-400 line-clamp-2">
                        {rec.description}
                      </p>

                      {/* Quick Stats */}
                      <div className="flex items-center gap-6 mt-3 text-sm">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-secondary-500 dark:text-secondary-400">
                            +{rec.estimatedImprovement}% impact
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-secondary-400">{getEffortIcon(rec.effort)}</span>
                          <span className="text-secondary-500 dark:text-secondary-400">
                            {rec.effort} effort
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors">
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-secondary-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-secondary-400" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-secondary-200 dark:border-secondary-700 bg-secondary-50 dark:bg-secondary-800/50 p-5"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-secondary-900 dark:text-white mb-2">
                          Expected Impact
                        </h4>
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                          {rec.impact}
                        </p>

                        <h4 className="font-medium text-secondary-900 dark:text-white mb-2">
                          Implementation Effort
                        </h4>
                        <div className="flex items-center gap-2">
                          <div className="text-lg tracking-wider text-secondary-700 dark:text-secondary-300">
                            {getEffortIcon(rec.effort)}
                          </div>
                          <span className="text-sm text-secondary-500 capitalize">{rec.effort}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-secondary-900 dark:text-white mb-2">
                          Estimated Improvement
                        </h4>
                        <div className="flex items-end gap-2 mb-4">
                          <span className="text-4xl font-bold text-green-500">
                            +{rec.estimatedImprovement}%
                          </span>
                          <ArrowUpRight className="w-6 h-6 text-green-500 mb-2" />
                        </div>

                        <Progress
                          value={rec.estimatedImprovement}
                          color="success"
                          size="lg"
                          showValue
                        />

                        <Button className="mt-4" size="sm">
                          Implement Recommendation
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
