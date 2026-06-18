import { useEffect, useState, useRef, type FormEvent } from 'react';
import { MinusCircle } from 'lucide-react';
import type { Product } from '../types/product';

const REASON_OPTIONS = ['Sold', 'Damaged', 'Returned', 'Adjustment', 'Other'] as const;

interface DeductStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSubmit: (productId: number, newStock: number) => Promise<void>;
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function inputClass(error?: string): string {
  return `w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow ${
    error ? 'border-red-300 bg-red-50' : 'border-slate-300 bg-white'
  }`;
}

export function DeductStockModal({ isOpen, onClose, products, onSubmit }: DeductStockModalProps) {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<string>('');
  const [reason, setReason] = useState<string>(REASON_OPTIONS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const highlightedRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedProduct = products.find((p) => p.id === selectedProductId);
  const quantityNum = parseInt(quantity, 10);
  const isValidQuantity = !isNaN(quantityNum) && quantityNum > 0;
  const stockAfterDeduction = selectedProduct ? selectedProduct.stock - quantityNum : 0;
  const isOverStock = selectedProduct && isValidQuantity && quantityNum > selectedProduct.stock;
  const isFormValid = selectedProduct && isValidQuantity && !isOverStock;

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSelectedProductId(null);
      setQuantity('');
      setReason(REASON_OPTIONS[0]);
      setSearchQuery('');
      setHighlightedIndex(-1);
      setDropdownOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (highlightedRef.current && dropdownOpen) {
      highlightedRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, dropdownOpen]);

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
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setHighlightedIndex(-1);
    if (e.target.value.trim()) {
      setDropdownOpen(true);
    } else {
      setDropdownOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'Escape':
        setDropdownOpen(false);
        setHighlightedIndex(-1);
        break;
      case 'ArrowDown':
        if (filteredProducts.length > 0) {
          e.preventDefault();
          setDropdownOpen(true);
          setHighlightedIndex((prev) =>
            prev < filteredProducts.length - 1 ? prev + 1 : 0
          );
        }
        break;
      case 'ArrowUp':
        if (filteredProducts.length > 0) {
          e.preventDefault();
          setDropdownOpen(true);
          setHighlightedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredProducts.length - 1
          );
        }
        break;
      case 'Enter':
        if (dropdownOpen && highlightedIndex >= 0 && filteredProducts[highlightedIndex]) {
          e.preventDefault();
          setSelectedProductId(filteredProducts[highlightedIndex].id);
          setSearchQuery(filteredProducts[highlightedIndex].name);
          setDropdownOpen(false);
          setHighlightedIndex(-1);
        }
        break;
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setSearchQuery(product.name);
    setDropdownOpen(false);
    setHighlightedIndex(-1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || !selectedProduct) return;

    setSubmitting(true);
    try {
      await onSubmit(selectedProduct.id, stockAfterDeduction);
      onClose();
    } catch {
      // Error handled by parent via toast
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative bg-white rounded-2xl shadow-xl w-[95vw] max-w-[95vw] sm:w-full sm:max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deduct-stock-title"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-4 sm:px-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-2">
            <MinusCircle className="w-6 h-6 text-red-600" />
            <h2 id="deduct-stock-title" className="text-xl font-bold text-slate-900">
              Deduct Stock
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 transition-colors rounded-lg hover:bg-slate-100"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <Field label="Product" required>
            <div ref={containerRef} className="space-y-2">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                  if (searchQuery.trim() && filteredProducts.length > 0) {
                    setDropdownOpen(true);
                  }
                }}
                className={inputClass()}
                placeholder="Search products..."
              />
              {dropdownOpen && filteredProducts.length > 0 && (
                <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-lg">
                  {filteredProducts.map((product, index) => (
                    <button
                      key={product.id}
                      ref={index === highlightedIndex ? highlightedRef : null}
                      type="button"
                      onClick={() => handleSelectProduct(product)}
                      className={`w-full px-3 py-2 text-left transition-colors flex items-center justify-between ${
                        selectedProductId === product.id
                          ? 'bg-indigo-50 text-indigo-900'
                          : index === highlightedIndex
                            ? 'bg-slate-100'
                            : 'hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-medium">{product.name}</span>
                      <span className="text-sm text-slate-500">Stock: {product.stock}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Field>

          <Field label="Deduct Quantity" required>
            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={inputClass()}
              placeholder="1"
            />
          </Field>

          <Field label="Reason">
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className={inputClass()}
            >
              {REASON_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>

          {selectedProduct && (
            <div className="space-y-2 p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">
                Current Stock: <span className="font-semibold text-slate-900">{selectedProduct.stock} units</span>
              </p>
              {isValidQuantity && (
                <p className="text-sm text-slate-600">
                  Stock after deduction: <span className={`font-semibold ${isOverStock ? 'text-red-600' : 'text-slate-900'}`}>{Math.max(0, stockAfterDeduction)} units</span>
                </p>
              )}
              {isOverStock && (
                <p className="text-sm text-red-600 font-medium">
                  Cannot deduct more than available stock
                </p>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isFormValid || submitting}
              className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {submitting ? 'Deducting...' : 'Confirm Deduction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
