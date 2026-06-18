import { AlertTriangle, CheckCircle, Package, XCircle } from 'lucide-react';

import type { Product } from '../types/product';
import { getStockStatus } from '../types/product';

interface InventorySummaryProps {
  products: Product[];
}

export function InventorySummary({ products }: InventorySummaryProps) {
  const total = products.length;
  const inStock = products.filter((p) => getStockStatus(p.stock) === 'in-stock').length;
  const lowStock = products.filter((p) => getStockStatus(p.stock) === 'low-stock').length;
  const outOfStock = products.filter((p) => getStockStatus(p.stock) === 'out-of-stock').length;

  const pills = [
    {
      icon: Package,
      label: `${total} Total Products`,
      bg: 'bg-blue-50',
      text: 'text-blue-700',
    },
    {
      icon: CheckCircle,
      label: `${inStock} In Stock`,
      bg: 'bg-green-50',
      text: 'text-green-700',
    },
    {
      icon: AlertTriangle,
      label: `${lowStock} Low Stock`,
      bg: 'bg-amber-50',
      text: 'text-amber-700',
    },
    {
      icon: XCircle,
      label: `${outOfStock} Out of Stock`,
      bg: 'bg-red-50',
      text: 'text-red-700',
    },
  ];

  return (
    <div className="flex flex-wrap gap-4 py-3 mb-4 border-b border-gray-100 w-full max-w-full">
      {pills.map(({ icon: Icon, label, bg, text }) => (
        <div
          key={label}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium ${bg} ${text}`}
        >
          <Icon className="w-4 h-4 flex-shrink-0" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
