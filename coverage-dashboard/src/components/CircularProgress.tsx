import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface CircularProgressProps {
  percentage: number;
  label: string;
  color?: string;
}

export const CircularProgress = ({
  percentage,
  label,
  color = '#ef4444'
}: CircularProgressProps) => {
  const data = [
    { name: 'Covered', value: percentage },
    { name: 'Uncovered', value: 100 - percentage },
  ];

  return (
    <div className="flex flex-col items-center">
      <ResponsiveContainer width={150} height={150}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={90}
            endAngle={-270}
            innerRadius={45}
            outerRadius={75}
            dataKey="value"
            strokeWidth={0}
          >
            <Cell fill={color} />
            <Cell fill="#e2e8f0" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 text-center">
        <div className="text-2xl font-bold text-slate-900 dark:text-white">
          {percentage.toFixed(1)}%
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
      </div>
    </div>
  );
};

