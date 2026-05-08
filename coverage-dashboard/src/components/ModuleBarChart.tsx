import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { Module } from '@/types';

interface ModuleBarChartProps {
  data: Module[];
  height?: number;
}

export const ModuleBarChart = ({ data, height = 300 }: ModuleBarChartProps) => {
  const chartData = data.slice(0, 10).map(module => ({
    name: module.name.split('.').pop() || module.name,
    coverage: parseFloat(module.coverage.toFixed(1)),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart
        data={chartData}
        margin={{ top: 5, right: 30, left: 0, bottom: 60 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="name"
          stroke="#64748b"
          angle={-45}
          textAnchor="end"
          height={100}
          style={{ fontSize: '12px' }}
        />
        <YAxis
          stroke="#64748b"
          domain={[0, 100]}
          style={{ fontSize: '12px' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
          }}
          formatter={(value) => `${value}%`}
        />
        <Legend />
        <Bar
          dataKey="coverage"
          fill="#ef4444"
          radius={[8, 8, 0, 0]}
          name="Coverage %"
        />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
};

