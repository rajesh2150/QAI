import { useNavigate } from 'react-router-dom';
import {
  ModulesTable,
  SkeletonTable,
  ErrorDisplay,
} from '@/components';
import { useModules } from '@/hooks/useCoverage';
import { useCoverageStore } from '@/store';
import type { Module } from '@/types';

export const Modules = () => {
  const navigate = useNavigate();
  const { modules, loading, error } = useModules();
  const { setSelectedModule } = useCoverageStore();

  const handleRowClick = (module: Module) => {
    setSelectedModule(module);
    navigate('/details', { state: { module } });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Modules
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          View coverage details for all modules and packages
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 card-shadow">
        {loading ? (
          <SkeletonTable />
        ) : error ? (
          <ErrorDisplay message={error} />
        ) : (
          <ModulesTable modules={modules} onRowClick={handleRowClick} />
        )}
      </div>
    </div>
  );
};

