export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 w-full max-w-full">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col min-h-[180px] min-w-0 max-w-full"
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="skeleton-shimmer h-5 w-3/4 rounded" />
            <div className="skeleton-shimmer h-5 w-16 rounded-full flex-shrink-0" />
          </div>
          <div className="space-y-2 mb-4 flex-1">
            <div className="skeleton-shimmer h-3 w-full rounded" />
            <div className="skeleton-shimmer h-3 w-5/6 rounded" />
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="skeleton-shimmer h-5 w-20 rounded-md" />
            <div className="skeleton-shimmer h-6 w-16 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
