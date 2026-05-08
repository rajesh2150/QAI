import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorDisplay = ({ message, onRetry }: ErrorDisplayProps) => (
  <div className="p-6 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20">
    <div className="flex items-start gap-4">
      <AlertCircle className="text-red-500 flex-shrink-0 mt-1" size={24} />
      <div className="flex-1">
        <h3 className="font-semibold text-red-900 dark:text-red-100 mb-1">
          Error Loading Data
        </h3>
        <p className="text-sm text-red-800 dark:text-red-200 mb-4">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
          >
            <RotateCcw size={16} />
            Retry
          </button>
        )}
      </div>
    </div>
  </div>
);

