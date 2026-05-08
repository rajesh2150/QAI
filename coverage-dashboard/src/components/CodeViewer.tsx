import clsx from 'clsx';
import type { CodeLine } from '@/types';

interface CodeViewerProps {
  lines: CodeLine[];
}

export const CodeViewer = ({ lines }: CodeViewerProps) => {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="bg-slate-800 text-slate-50 p-4 border-b border-slate-700">
        <h3 className="font-semibold">Code Coverage View</h3>
      </div>
      <div className="overflow-x-auto font-mono text-sm">
        {lines.map((line) => (
          <div
            key={line.lineNumber}
            className={clsx(
              'flex',
              line.covered
                ? 'bg-green-50 dark:bg-green-900/20'
                : 'bg-red-50 dark:bg-red-900/20'
            )}
          >
            <div className="w-14 flex-shrink-0 px-4 py-2 select-none border-r border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900">
              {line.lineNumber}
            </div>
            <div className="flex-1 px-4 py-2">
              <div className="flex items-center gap-2">
                <span className={clsx(
                  'inline-block w-6 text-center text-xs font-bold',
                  line.covered
                    ? 'text-green-600'
                    : 'text-red-600'
                )}>
                  {line.hitCount}
                </span>
                <code className="text-slate-900 dark:text-slate-50 whitespace-pre-wrap break-words">
                  {line.content}
                </code>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

