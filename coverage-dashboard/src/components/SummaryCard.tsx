import { ReactNode } from 'react';
import clsx from 'clsx';

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const SummaryCard = ({
  title,
  value,
  icon,
  description,
  trend,
  trendValue,
  variant = 'default',
}: SummaryCardProps) => {
  const bgClass = {
    default: 'bg-slate-50 dark:bg-slate-800',
    success: 'bg-green-50 dark:bg-green-900/20',
    warning: 'bg-amber-50 dark:bg-amber-900/20',
    danger: 'bg-red-50 dark:bg-red-900/20',
  }[variant];

  const textClass = {
    default: 'text-slate-900',
    success: 'text-green-900',
    warning: 'text-amber-900',
    danger: 'text-red-900',
  }[variant];

  return (
    <div className={clsx('p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow', bgClass)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className={clsx('text-3xl font-bold', textClass)}>{value}</p>
          {description && (
            <p className="text-xs text-slate-500 dark:text-slate-500">{description}</p>
          )}
          {trend && trendValue && (
            <div className={clsx(
              'text-xs font-semibold mt-2',
              trend === 'up' ? 'text-green-600' : 'text-red-600'
            )}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </div>
          )}
        </div>
        <div className="p-3 rounded-lg bg-white/50 dark:bg-slate-700/50">
          {icon}
        </div>
      </div>
    </div>
  );
};

