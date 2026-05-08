import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';
import { ProgressBar } from './ProgressBar';
import type { Module } from '@/types';

interface ModulesTableProps {
  modules: Module[];
  onRowClick?: (module: Module) => void;
}

type SortKey = 'name' | 'coverage' | 'missedLines' | 'coveredLines';
type SortOrder = 'asc' | 'desc';

export const ModulesTable = ({ modules, onRowClick }: ModulesTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('coverage');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const filteredAndSorted = useMemo(() => {
    let result = modules.filter(m =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === 'string') {
        return sortOrder === 'asc'
          ? aVal.localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal);
      }

      const diff = (aVal as number) - (bVal as number);
      return sortOrder === 'asc' ? diff : -diff;
    });

    return result;
  }, [modules, searchTerm, sortKey, sortOrder]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <ChevronUp size={16} className="opacity-30" />;
    return sortOrder === 'asc' ? (
      <ChevronUp size={16} />
    ) : (
      <ChevronDown size={16} />
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search modules..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
              <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white"
                >
                  Name
                  <SortIcon column="name" />
                </button>
              </th>
              <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                <button
                  onClick={() => handleSort('coverage')}
                  className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white"
                >
                  Coverage
                  <SortIcon column="coverage" />
                </button>
              </th>
              <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                <button
                  onClick={() => handleSort('coveredLines')}
                  className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white"
                >
                  Covered Lines
                  <SortIcon column="coveredLines" />
                </button>
              </th>
              <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                <button
                  onClick={() => handleSort('missedLines')}
                  className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white"
                >
                  Missed Lines
                  <SortIcon column="missedLines" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((module, idx) => (
              <tr
                key={module.id}
                onClick={() => onRowClick?.(module)}
                className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white truncate">
                  {module.name}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <ProgressBar
                      percentage={module.coverage}
                      size="md"
                    />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white min-w-12">
                      {module.coverage.toFixed(1)}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                  {module.coveredLines.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                  {module.missedLines.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="text-center py-8">
          <p className="text-slate-500 dark:text-slate-400">No modules found</p>
        </div>
      )}
    </div>
  );
};

