import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  CodeViewer,
  ProgressBar,
  SkeletonChart,
  ErrorDisplay,
} from '@/components';
import { coverageService } from '@/services/api';
import { useCoverageStore } from '@/store';
import type { ClassDetail, Module } from '@/types';

export const FileDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedModule } = useCoverageStore();
  const [classDetail, setClassDetail] = useState<ClassDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const module = selectedModule || (location.state?.module as Module);

  useEffect(() => {
    if (!module) {
      setError('No module selected');
      return;
    }

    const fetchClassDetail = async () => {
      setLoading(true);
      try {
        const data = await coverageService.getClassDetail(module.name);
        setClassDetail(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch class details');
      } finally {
        setLoading(false);
      }
    };

    fetchClassDetail();
  }, [module]);

  if (!module) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-slate-600 dark:text-slate-400 mb-4">No module selected</p>
          <button
            onClick={() => navigate('/modules')}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Go to Modules
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/modules')}
          className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium mb-4 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Modules
        </button>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {module.name}
        </h1>
      </div>

      {/* Module Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Coverage</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {module.coverage.toFixed(1)}%
          </p>
          <ProgressBar percentage={module.coverage} />
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Covered Lines</p>
          <p className="text-2xl font-bold text-green-600">
            {module.coveredLines.toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Missed Lines</p>
          <p className="text-2xl font-bold text-red-600">
            {module.missedLines.toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total Lines</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {(module.coveredLines + module.missedLines).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Class Info */}
      {!loading && classDetail && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Line Coverage</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {classDetail.lineCoverage.toFixed(1)}%
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Branch Coverage</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {classDetail.branchCoverage.toFixed(1)}%
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Method Coverage</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {classDetail.methodCoverage.toFixed(1)}%
            </p>
          </div>
        </div>
      )}

      {/* Code Viewer */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
        {loading ? (
          <SkeletonChart />
        ) : error ? (
          <ErrorDisplay message={error} />
        ) : classDetail ? (
          <CodeViewer lines={classDetail.lines} />
        ) : null}
      </div>

      {/* Legend */}
      <div className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-200 dark:bg-green-900 rounded"></div>
          <span className="text-slate-600 dark:text-slate-400">Covered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-200 dark:bg-red-900 rounded"></div>
          <span className="text-slate-600 dark:text-slate-400">Not Covered</span>
        </div>
      </div>
    </div>
  );
};

