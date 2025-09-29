'use client';

import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface WaterfallChartProps {
  title: string;
  data: Array<{
    category: string;
    value: number;
  }>;
  valueFormatter?: (value: number) => string;
  colorScheme?: 'default' | 'monochrome';
}

export function WaterfallChart({
  title,
  data,
  valueFormatter = (value) => value.toString(),
  colorScheme = 'default',
}: WaterfallChartProps) {

  const processedData = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        labels: ['No Data'],
        values: [0],
        colors: ['#e5e7eb'],
      };
    }

    // Sort by absolute value for better visualization
    const sortedData = [...data].sort((a, b) => Math.abs(b.value) - Math.abs(a.value));

    const colors = colorScheme === 'monochrome'
      ? sortedData.map(() => '#3b82f6') // Blue for all bars
      : sortedData.map((item) =>
          item.value >= 0 ? '#10b981' : '#ef4444' // Green for positive, red for negative
        );

    return {
      labels: sortedData.map(item => item.category),
      values: sortedData.map(item => item.value),
      colors,
    };
  }, [data, colorScheme]);

  const chartData: ChartData<'bar'> = {
    labels: processedData.labels,
    datasets: [
      {
        label: title,
        data: processedData.values,
        backgroundColor: processedData.colors,
        borderColor: processedData.colors.map(color => color.replace('b3', '80')),
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed.y;
            return `${context.label}: ${valueFormatter(value)}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 0,
        },
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#f3f4f6',
        },
        ticks: {
          callback: function(value) {
            return valueFormatter(value as number);
          },
        },
      },
    },
  };

  return (
    <div className="h-80">
      <Bar data={chartData} options={options} />
    </div>
  );
}
