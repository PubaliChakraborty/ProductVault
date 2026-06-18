import type { Product } from '../types/product';
import { getStockLabel, getStockStatus } from '../types/product';
import { HighlightText } from './HighlightText';

interface ProductCardProps {
  product: Product;
  searchQuery: string;
  index: number;
}

const stockBadgeStyles = {
  'in-stock': 'bg-green-100 text-green-800',
  'low-stock': 'bg-amber-100 text-amber-800',
  'out-of-stock': 'bg-red-100 text-red-700',
} as const;

export function ProductCard({ product, searchQuery, index }: ProductCardProps) {
  const stockStatus = getStockStatus(product.stock);

  return (
    <article
      className="product-card p-5 opacity-0 animate-fade-in flex flex-col min-w-0 max-w-full group"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-slate-900 text-lg leading-tight min-w-0">
          <HighlightText text={product.name} query={searchQuery} />
        </h3>
        <span
          className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${stockBadgeStyles[stockStatus]}`}
        >
          {getStockLabel(stockStatus)}
        </span>
      </div>

      <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-1">
        <HighlightText text={product.description} query={searchQuery} />
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700">
          {product.category}
        </span>
        <span className="text-lg font-bold text-slate-900">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100">
        <span className="text-xs text-gray-400">Stock: {product.stock}</span>
      </div>
    </article>
  );
}
