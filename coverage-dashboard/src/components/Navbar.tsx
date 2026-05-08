import { Moon, Sun, BarChart3 } from 'lucide-react';
import { useCoverageStore } from '@/store';

export const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useCoverageStore();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500 rounded-lg">
            <BarChart3 size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Coverage Dashboard
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">JaCoCo Reports</p>
          </div>
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <Sun size={20} className="text-amber-500" />
          ) : (
            <Moon size={20} className="text-slate-700" />
          )}
        </button>
      </div>
    </header>
  );
};

