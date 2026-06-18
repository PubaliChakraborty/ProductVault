interface CategoryFilterProps {
  value: string;
  onChange: (value: string) => void;
  categories: string[];
}

export function CategoryFilter({ value, onChange, categories }: CategoryFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-shrink-0 w-auto px-3 py-1.5 sm:px-4 sm:py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow cursor-pointer text-xs sm:text-sm"
      aria-label="Filter by category"
    >
      <option value="">All Categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}
