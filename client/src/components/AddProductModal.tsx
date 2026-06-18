import { useEffect, useState, type FormEvent } from 'react';
import { CATEGORIES, type CreateProductInput } from '../types/product';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateProductInput) => Promise<void>;
}

interface FormErrors {
  name?: string;
  description?: string;
  category?: string;
  price?: string;
  stock?: string;
}

const initialForm: CreateProductInput = {
  name: '',
  description: '',
  category: 'Electronics',
  price: 0,
  stock: 0,
};

function validateForm(data: CreateProductInput): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length > 200) {
    errors.name = 'Name must be 200 characters or less';
  }

  if (!data.description.trim()) {
    errors.description = 'Description is required';
  } else if (data.description.trim().length > 1000) {
    errors.description = 'Description must be 1000 characters or less';
  }

  if (!data.category) {
    errors.category = 'Category is required';
  }

  if (isNaN(data.price) || data.price < 0) {
    errors.price = 'Price must be a non-negative number';
  }

  if (isNaN(data.stock) || data.stock < 0 || !Number.isInteger(data.stock)) {
    errors.stock = 'Stock must be a non-negative whole number';
  }

  return errors;
}

export function AddProductModal({ isOpen, onClose, onSubmit }: AddProductModalProps) {
  const [form, setForm] = useState<CreateProductInput>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
      setErrors({});
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      onClose();
    } catch {
      // Error handled by parent via toast
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = <K extends keyof CreateProductInput>(
    field: K,
    value: CreateProductInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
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
        aria-labelledby="add-product-title"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-4 py-4 sm:px-6 flex items-center justify-between rounded-t-2xl">
          <h2 id="add-product-title" className="text-xl font-bold text-slate-900">
            Add New Product
          </h2>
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
          <Field label="Name" error={errors.name} required>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={inputClass(errors.name)}
              placeholder="Product name"
            />
          </Field>

          <Field label="Description" error={errors.description} required>
            <textarea
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={3}
              className={inputClass(errors.description)}
              placeholder="Brief product description"
            />
          </Field>

          <Field label="Category" error={errors.category} required>
            <select
              value={form.category}
              onChange={(e) => updateField('category', e.target.value)}
              className={inputClass(errors.category)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Price ($)" error={errors.price} required>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price || ''}
                onChange={(e) => updateField('price', parseFloat(e.target.value) || 0)}
                className={inputClass(errors.price)}
                placeholder="0.00"
              />
            </Field>

            <Field label="Stock" error={errors.stock} required>
              <input
                type="number"
                min="0"
                step="1"
                value={form.stock || ''}
                onChange={(e) => updateField('stock', parseInt(e.target.value) || 0)}
                className={inputClass(errors.stock)}
                placeholder="0"
              />
            </Field>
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
              disabled={submitting}
              className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {submitting ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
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
