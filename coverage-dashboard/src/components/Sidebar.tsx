import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, BarChart2, FileText } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/modules', label: 'Modules', icon: Package },
  { path: '/reports', label: 'Reports', icon: BarChart2 },
  { path: '/details', label: 'File Details', icon: FileText },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-[calc(100vh-4rem)] overflow-y-auto">
      <nav className="p-4 space-y-2">
        {navItems.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={clsx(
              'flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all',
              location.pathname === path
                ? 'bg-red-500 text-white shadow-lg'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            )}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

