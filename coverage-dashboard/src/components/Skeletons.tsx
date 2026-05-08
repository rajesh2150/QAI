export const SkeletonCard = () => (
  <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
    <div className="space-y-3">
      <div className="h-4 w-20 skeleton" />
      <div className="h-8 w-32 skeleton" />
      <div className="h-3 w-40 skeleton" />
    </div>
  </div>
);

export const SkeletonTable = () => (
  <div className="space-y-2">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="h-12 skeleton rounded-lg" />
    ))}
  </div>
);

export const SkeletonChart = () => (
  <div className="w-full h-96 skeleton rounded-lg" />
);

export const TableRowSkeleton = () => (
  <tr>
    <td className="px-4 py-3"><div className="h-4 w-40 skeleton" /></td>
    <td className="px-4 py-3"><div className="h-4 w-20 skeleton" /></td>
    <td className="px-4 py-3"><div className="h-4 w-24 skeleton" /></td>
    <td className="px-4 py-3"><div className="h-4 w-24 skeleton" /></td>
  </tr>
);

