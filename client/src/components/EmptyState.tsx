interface EmptyStateProps {
  searchQuery: string;
  category: string;
  inStockOnly: boolean;
  onClearSearch: () => void;
  onClearFilters?: () => void;
}

export function EmptyState({
  searchQuery,
  category,
  inStockOnly,
  onClearSearch,
  onClearFilters,
}: EmptyStateProps) {
  const hasSearch = searchQuery.trim() !== '';
  const hasOtherFilters = category !== '' || inStockOnly;

  if (hasSearch) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-slide-up">
        <div className="w-24 h-24 mb-6 rounded-full bg-slate-100 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No products found</h3>
        <p className="text-slate-500 max-w-md mb-6">
          No products found for &lsquo;
          <span className="font-medium text-slate-700">{searchQuery}</span>
          &rsquo;
          {category && (
            <> in <span className="font-medium text-slate-700">{category}</span></>
          )}
          {inStockOnly && <> (in stock only)</>}.
        </p>
        <button
          onClick={onClearSearch}
          className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
        >
          Clear Search
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-slide-up">
      <div className="w-24 h-24 mb-6 rounded-full bg-slate-100 flex items-center justify-center">
        <svg
          className="w-12 h-12 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M10 10l4 4"
          />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">No results found</h3>
      <p className="text-slate-500 max-w-md mb-6">
        {hasOtherFilters ? (
          <>
            We couldn&apos;t find any products matching your filters
            {category && (
              <> in <span className="font-medium text-slate-700">{category}</span></>
            )}
            {inStockOnly && <> (in stock only)</>}.
          </>
        ) : (
          'No products available yet. Add your first product to get started!'
        )}
      </p>
      {hasOtherFilters && onClearFilters && (
        <button
          onClick={onClearFilters}
          className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
