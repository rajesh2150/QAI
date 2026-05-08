import { useMemo } from 'react';
import {
  ModuleBarChart,
  SkeletonChart,
  ErrorDisplay,
} from '@/components';
import { useModules, useCoverageSummary } from '@/hooks/useCoverage';

export const Reports = () => {
  const { modules, loading: modulesLoading, error: modulesError } = useModules();
  const { summary, loading: summaryLoading } = useCoverageSummary();

  const stats = useMemo(() => {
    if (!modules.length) return null;

    const totalCovered = modules.reduce((sum, m) => sum + m.coveredLines, 0);
    const totalMissed = modules.reduce((sum, m) => sum + m.missedLines, 0);
    const totalLines = totalCovered + totalMissed;
    const avgCoverage = modules.reduce((sum, m) => sum + m.coverage, 0) / modules.length;

    return {
      totalCovered,
      totalMissed,
      totalLines,
      avgCoverage,
      moduleCount: modules.length,
    };
  }, [modules]);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Reports
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Detailed analysis and module-wise coverage comparisons
        </p>
      </div>

      {/* Statistics */}
      {stats && !summaryLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total Modules</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats.moduleCount}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total Lines</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats.totalLines.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Covered Lines</p>
            <p className="text-3xl font-bold text-green-600">
              {stats.totalCovered.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Missed Lines</p>
            <p className="text-3xl font-bold text-red-600">
              {stats.totalMissed.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Average Coverage</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {stats.avgCoverage.toFixed(1)}%
            </p>
          </div>
        </div>
      )}

      {/* Module Comparison Chart */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Module-wise Coverage
        </h2>
        {modulesLoading ? (
          <SkeletonChart />
        ) : modulesError ? (
          <ErrorDisplay message={modulesError} />
        ) : (
          <ModuleBarChart data={modules} height={400} />
        )}
      </div>

      {/* Module List with Details */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Top Covered Modules
        </h2>
        <div className="space-y-3">
          {modules
            .sort((a, b) => b.coverage - a.coverage)
            .slice(0, 10)
            .map((module, idx) => (
              <div
                key={module.id}
                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white truncate">
                      {module.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {module.coveredLines} covered / {module.missedLines} missed
                    </p>
                  </div>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  {module.coverage.toFixed(1)}%
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

