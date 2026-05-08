import { useEffect } from 'react';
import {
  TrendingUp,
  Code,
  Zap,
  CheckCircle2
} from 'lucide-react';
import {
  SummaryCard,
  CircularProgress,
  CoverageLineChart,
  CoveragePieChart,
  SkeletonCard,
  SkeletonChart,
  ErrorDisplay,
} from '@/components';
import { useCoverageSummary, useCoverageTrend } from '@/hooks/useCoverage';
import { useCoverageStore } from '@/store';

export const Dashboard = () => {
  const { summary, loading: summaryLoading, error: summaryError } = useCoverageSummary();
  const { trend, loading: trendLoading, error: trendError } = useCoverageTrend();
  const { setError } = useCoverageStore();

  useEffect(() => {
    if (summaryError) setError(summaryError);
  }, [summaryError, setError]);

  const loading = summaryLoading || trendLoading;

  return (
    <div className="p-8 space-y-8">
      {/* Summary Cards */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
          Coverage Overview
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          ) : summary ? (
            <>
              <SummaryCard
                title="Line Coverage"
                value={`${summary.lineCoverage.toFixed(1)}%`}
                icon={<Code className="text-blue-500" size={28} />}
                trend="up"
                trendValue="+2.5%"
                variant="success"
              />
              <SummaryCard
                title="Branch Coverage"
                value={`${summary.branchCoverage.toFixed(1)}%`}
                icon={<Zap className="text-amber-500" size={28} />}
                trend="up"
                trendValue="+1.2%"
                variant="warning"
              />
              <SummaryCard
                title="Method Coverage"
                value={`${summary.methodCoverage.toFixed(1)}%`}
                icon={<CheckCircle2 className="text-green-500" size={28} />}
                trend="up"
                trendValue="+3.1%"
                variant="success"
              />
              <SummaryCard
                title="Class Coverage"
                value={`${summary.classCoverage.toFixed(1)}%`}
                icon={<TrendingUp className="text-red-500" size={28} />}
                trend="down"
                trendValue="-0.5%"
                variant="danger"
              />
            </>
          ) : null}
        </div>
      </div>

      {/* Circular Progress */}
      {!loading && summary && (
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Coverage Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
              <CircularProgress
                percentage={summary.lineCoverage}
                label="Line Coverage"
                color="#ef4444"
              />
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
              <CircularProgress
                percentage={summary.branchCoverage}
                label="Branch Coverage"
                color="#f97316"
              />
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
              <CircularProgress
                percentage={summary.methodCoverage}
                label="Method Coverage"
                color="#22c55e"
              />
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
              <CircularProgress
                percentage={summary.classCoverage}
                label="Class Coverage"
                color="#3b82f6"
              />
            </div>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Coverage Trend
          </h3>
          {trendLoading ? (
            <SkeletonChart />
          ) : trendError ? (
            <ErrorDisplay message={trendError} />
          ) : (
            <CoverageLineChart data={trend} height={300} />
          )}
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Coverage Distribution
          </h3>
          {summaryLoading ? (
            <SkeletonChart />
          ) : summary ? (
            <CoveragePieChart
              lineCoverage={summary.lineCoverage}
              branchCoverage={summary.branchCoverage}
              methodCoverage={summary.methodCoverage}
              classCoverage={summary.classCoverage}
              height={300}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};

