import { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { Search, XCircle } from 'lucide-react';

import type { Product } from '../types/product';
import { HighlightText } from './HighlightText';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  suggestionPool: Product[];
  categoryFilter: string;
  inStockOnly: boolean;
}

function buildScopeLabel(
  categoryFilter: string,
  inStockOnly: boolean,
  poolCount: number
): string {
  const scopeParts: string[] = [];

  if (categoryFilter) {
    scopeParts.push(categoryFilter);
  } else {
    scopeParts.push('All Categories');
  }

  if (inStockOnly) {
    scopeParts.push('In Stock Only');
  }

  return `Searching in: ${scopeParts.join(', ')} (${poolCount} products)`;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  function SearchBar(
    { value, onChange, suggestionPool, categoryFilter, inStockOnly },
    ref
  ) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const highlightedRef = useRef<HTMLButtonElement>(null);

    const suggestions = useMemo(() => {
      const query = value.trim().toLowerCase();
      if (!query) return [];

      return suggestionPool
        .filter((p) => p.name.toLowerCase().includes(query))
        .slice(0, 5);
    }, [value, suggestionPool]);

    const scopeLabel = useMemo(
      () => buildScopeLabel(categoryFilter, inStockOnly, suggestionPool.length),
      [categoryFilter, inStockOnly, suggestionPool.length]
    );

    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setDropdownOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
      if (highlightedRef.current && dropdownOpen) {
        highlightedRef.current.scrollIntoView({ block: 'nearest' });
      }
    }, [highlightedIndex, dropdownOpen]);

    const focusInput = () => {
      requestAnimationFrame(() => {
        if (ref && typeof ref !== 'function') {
          ref.current?.focus();
        }
      });
    };

    const handleClear = () => {
      onChange('');
      setDropdownOpen(false);
      setHighlightedIndex(-1);
      focusInput();
    };

    const handleSelectSuggestion = (name: string) => {
      onChange(name);
      setDropdownOpen(false);
      setHighlightedIndex(-1);
      focusInput();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      switch (e.key) {
        case 'Escape':
          setDropdownOpen(false);
          setHighlightedIndex(-1);
          break;
        case 'ArrowDown':
          if (suggestions.length > 0) {
            e.preventDefault();
            setDropdownOpen(true);
            setHighlightedIndex((prev) =>
              prev < suggestions.length - 1 ? prev + 1 : 0
            );
          }
          break;
        case 'ArrowUp':
          if (suggestions.length > 0) {
            e.preventDefault();
            setDropdownOpen(true);
            setHighlightedIndex((prev) =>
              prev > 0 ? prev - 1 : suggestions.length - 1
            );
          }
          break;
        case 'Enter':
          if (dropdownOpen && highlightedIndex >= 0 && suggestions[highlightedIndex]) {
            e.preventDefault();
            handleSelectSuggestion(suggestions[highlightedIndex].name);
          }
          break;
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
      setHighlightedIndex(-1);
      if (e.target.value.trim()) {
        setDropdownOpen(true);
      } else {
        setDropdownOpen(false);
      }
    };

    const showClear = value.length > 0;
    const showShortcut = !value;

    return (
      <div ref={containerRef} className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (value.trim() && suggestions.length > 0) {
              setDropdownOpen(true);
            }
          }}
          placeholder="Search products..."
          className="w-full pl-10 pr-20 py-2.5 sm:py-3 border border-slate-300 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:shadow-md transition-all duration-200 text-sm"
          aria-label="Search products"
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
          autoComplete="off"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {showClear && (
            <button
              type="button"
              onClick={handleClear}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Clear search"
            >
              <XCircle className="w-5 h-5" />
            </button>
          )}
          {showShortcut && (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-xs text-slate-400 bg-slate-100 border border-slate-200 rounded">
              /
            </kbd>
          )}
        </div>

        {dropdownOpen && suggestions.length > 0 && (
          <div
            className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-slate-200 z-50 overflow-hidden"
            role="listbox"
          >
            <ul>
              {suggestions.map((product, index) => (
                <li key={product.id} role="option">
                  <button
                    ref={index === highlightedIndex ? highlightedRef : null}
                    type="button"
                    onClick={() => handleSelectSuggestion(product.name)}
                    className={`w-full px-4 py-2 text-left transition-colors flex items-center justify-between gap-3 ${
                      index === highlightedIndex
                        ? 'bg-slate-100'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-medium text-slate-900 truncate">
                      <HighlightText text={product.name} query={value} />
                    </span>
                    <span className="text-xs text-slate-500 flex-shrink-0">{product.category}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="px-4 py-2 border-t border-slate-100 bg-slate-50">
              <p className="text-xs text-slate-400">{scopeLabel}</p>
            </div>
          </div>
        )}
      </div>
    );
  }
);
