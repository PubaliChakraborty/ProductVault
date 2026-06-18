interface InStockToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function InStockToggle({ checked, onChange }: InStockToggleProps) {
  return (
    <label className="inline-flex flex-shrink-0 items-center gap-2 px-3 py-1.5 sm:px-3 sm:py-2 border border-slate-300 rounded-lg bg-white cursor-pointer hover:bg-slate-50 transition-colors whitespace-nowrap select-none text-xs sm:text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
      />
      <span className="text-xs sm:text-sm font-medium text-slate-700">In Stock Only</span>
    </label>
  );
}
