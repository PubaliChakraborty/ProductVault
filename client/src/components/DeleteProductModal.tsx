import { useEffect, useState, useRef, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import type { Product } from '../types/product';

const DELETE_REASONS = [
  'Discontinued',
  'Duplicate Product',
  'Incorrect Entry',
  'Damaged Inventory',
  'Supplier Issue',
  'Seasonal Product',
  'Other',
] as const;

interface DeleteProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSubmit: (productId: number) => Promise<void>;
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
  return `w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-shadow ${
    error ? 'border-red-300 bg-red-50' : 'border-slate-300 bg-white'
  }`;
}

export function DeleteProductModal({ isOpen, onClose, products, onSubmit }: DeleteProductModalProps) {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [reason, setReason] = useState<string>(DELETE_REASONS[0]);
  const [notes, setNotes] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const highlightedRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedProduct = products.find((p) => p.id === selectedProductId);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSelectedProductId(null);
      setReason(DELETE_REASONS[0]);
      setNotes('');
      setSearchQuery('');
      setConfirmed(false);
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
    if (!selectedProduct || !confirmed) return;

    setSubmitting(true);
    try {
      await onSubmit(selectedProduct.id);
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
        aria-labelledby="delete-product-title"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-4 sm:px-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-2">
            <Trash2 className="w-6 h-6 text-red-600" />
            <h2 id="delete-product-title" className="text-xl font-bold text-slate-900">
              Delete Product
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
                placeholder="Search products by name or category..."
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
                          ? 'bg-red-50 text-red-900'
                          : index === highlightedIndex
                            ? 'bg-slate-100'
                            : 'hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <span className="font-medium">{product.name}</span>
                        <span className="ml-2 text-sm text-slate-500">{product.category}</span>
                      </div>
                      <span className="text-sm text-slate-500">Stock: {product.stock}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Field>

          {selectedProduct && (
            <div className="space-y-2 p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600">
                <span className="font-medium text-slate-900">Name:</span> {selectedProduct.name}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-medium text-slate-900">Category:</span> {selectedProduct.category}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-medium text-slate-900">Price:</span> ${selectedProduct.price.toFixed(2)}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-medium text-slate-900">Current Stock:</span> {selectedProduct.stock} units
              </p>
            </div>
          )}

          <Field label="Deletion Reason" required>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className={inputClass()}
            >
              {DELETE_REASONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Notes">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className={inputClass()}
              placeholder="Additional notes about this deletion..."
            />
          </Field>

          <div className="p-4 bg-red-50 rounded-lg border border-red-100">
            <p className="text-sm text-red-700 font-medium mb-3">
              Deleting a product permanently removes it from the catalog.
            </p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-red-700">I understand this action cannot be undone.</span>
            </label>
          </div>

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
              disabled={!selectedProduct || !confirmed || submitting}
              className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {submitting ? 'Deleting...' : 'Delete Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}