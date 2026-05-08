import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface CoveragePieChartProps {
  lineCoverage: number;
  branchCoverage: number;
  methodCoverage: number;
  classCoverage: number;
  height?: number;
}

export const CoveragePieChart = ({
  lineCoverage,
  branchCoverage,
  methodCoverage,
  classCoverage,
  height = 300,
}: CoveragePieChartProps) => {
  const data = [
    { name: 'Line Coverage', value: lineCoverage },
    { name: 'Branch Coverage', value: branchCoverage },
    { name: 'Method Coverage', value: methodCoverage },
    { name: 'Class Coverage', value: classCoverage },
  ];

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e'];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsPieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
        <Legend />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

