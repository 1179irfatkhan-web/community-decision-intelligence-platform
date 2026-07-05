import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import type { ChartData } from '@/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
};

const getChartColors = (isDark: boolean) => ({
  primary: '#3b82f6',
  secondary: '#64748b',
  accent: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  success: '#22c55e',
  grid: isDark ? '#334155' : '#e5e7eb',
  text: isDark ? '#94a3b8' : '#64748b',
  background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
});

interface TrafficChartProps {
  data: ChartData;
  height?: number;
  showLegend?: boolean;
}

export const TrafficChart: React.FC<TrafficChartProps> = ({ data, height = 300, showLegend = false }) => {
  const isDark = document.documentElement.classList.contains('dark');
  const colors = getChartColors(isDark);

  const options = {
    ...defaultOptions,
    plugins: {
      legend: {
        display: showLegend,
        labels: {
          color: colors.text,
        },
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
};

interface PollutionChartProps {
  data: ChartData;
  height?: number;
}

export const PollutionChart: React.FC<PollutionChartProps> = ({ data, height = 300 }) => {
  const isDark = document.documentElement.classList.contains('dark');
  const colors = getChartColors(isDark);

  const options = {
    ...defaultOptions,
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
        min: 0,
        max: 200,
      },
    },
  };

  const chartData = {
    ...data,
    datasets: data.datasets.map((dataset) => ({
      ...dataset,
      backgroundColor: colors.background,
      borderColor: dataset.borderColor || colors.primary,
      fill: true,
      tension: 0.4,
    })),
  };

  return (
    <div style={{ height }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

interface EnergyChartProps {
  data: ChartData;
  height?: number;
  stacked?: boolean;
}

export const EnergyChart: React.FC<EnergyChartProps> = ({ data, height = 300, stacked = false }) => {
  const isDark = document.documentElement.classList.contains('dark');
  const colors = getChartColors(isDark);

  const options = {
    ...defaultOptions,
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
        stacked,
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
        stacked,
      },
    },
  };

  return (
    <div style={{ height }}>
      <Bar data={data} options={options} />
    </div>
  );
};

interface WaterChartProps {
  data: ChartData;
  height?: number;
}

export const WaterChart: React.FC<WaterChartProps> = ({ data, height = 300 }) => {
  const isDark = document.documentElement.classList.contains('dark');
  const colors = getChartColors(isDark);

  const options = {
    ...defaultOptions,
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
        min: 0,
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: colors.text,
        },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
};

interface CategoryChartProps {
  data: ChartData;
  height?: number;
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ data, height = 300 }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
    },
    cutout: '65%',
  };

  return (
    <div style={{ height }}>
      <Doughnut data={data} options={options} />
    </div>
  );
};

interface PredictionChartProps {
  data: ChartData;
  height?: number;
  predictions?: number[];
}

export const PredictionChart: React.FC<PredictionChartProps> = ({ data, height = 300, predictions }) => {
  const isDark = document.documentElement.classList.contains('dark');
  const colors = getChartColors(isDark);

  const actualData = data.datasets[0].data;
  const lastIndex = actualData.length - 1;

  const predictionData = [...Array(lastIndex + 8)].map((_, i) => {
    if (i <= lastIndex) {
      return actualData[i] as number;
    }
    return predictions ? predictions[i - lastIndex - 1] : actualData[lastIndex] as number;
  });

  const chartData = {
    labels: [...data.labels.slice(0, lastIndex + 1), ...['+1h', '+2h', '+3h', '+4h', '+5h', '+6h', '+7h', '+8h'].slice(0, 7)],
    datasets: [
      {
        label: 'Actual',
        data: [...actualData, ...Array(7).fill(null)] as number[],
        borderColor: colors.primary,
        backgroundColor: 'transparent',
        tension: 0.4,
        pointRadius: 3,
      },
      {
        label: 'Predicted',
        data: [...Array(lastIndex).fill(null), actualData[lastIndex], ...predictionData.slice(lastIndex + 1)] as number[],
        borderColor: colors.accent,
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: colors.text,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.text,
        },
      },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={chartData} options={options} />
    </div>
  );
};
