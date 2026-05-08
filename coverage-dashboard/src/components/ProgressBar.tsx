import clsx from 'clsx';

interface ProgressBarProps {
  percentage: number;
  variant?: 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export const ProgressBar = ({
  percentage,
  variant = 'success',
  size = 'md',
  animate = true
}: ProgressBarProps) => {
  const heightClass = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }[size];

  const bgClass = {
    success: 'bg-green-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
  }[variant];

  return (
    <div className={clsx('w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden', heightClass)}>
      <div
        className={clsx(
          bgClass,
          'h-full rounded-full transition-all duration-500',
          animate && 'shadow-lg'
        )}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
};

