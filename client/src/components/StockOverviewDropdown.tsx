import { useState, useRef, useEffect, useMemo } from 'react';
import { BarChart2, ChevronDown, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import type { Product } from '../types/product';
import { getStockStatus } from '../types/product';

interface StockOverviewDropdownProps {
  products: Product[];
}

export function StockOverviewDropdown({ products }: StockOverviewDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedTab, setExpandedTab] = useState<'in-stock' | 'low-stock' | 'out-of-stock' | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const inStockProducts = products.filter((p) => getStockStatus(p.stock) === 'in-stock');
  const lowStockProducts = products.filter((p) => getStockStatus(p.stock) === 'low-stock');
  const outOfStockProducts = products.filter((p) => getStockStatus(p.stock) === 'out-of-stock');

  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);

  const groupProductsByCategory = (productList: Product[]) => {
    return productList.reduce((groups, product) => {
      const category = product.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(product);
      return groups;
    }, {} as Record<string, Product[]>);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getStockBadgeStyle = (stock: number) => {
    if (stock > 5) return 'bg-green-100 text-green-800';
    if (stock >= 1) return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  const tabs = [
    {
      id: 'in-stock' as const,
      icon: CheckCircle,
      label: 'In Stock',
      count: inStockProducts.length,
      bg: 'bg-green-50',
      text: 'text-green-700',
      products: inStockProducts,
    },
    {
      id: 'low-stock' as const,
      icon: AlertTriangle,
      label: 'Low Stock',
      count: lowStockProducts.length,
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      products: lowStockProducts,
    },
    {
      id: 'out-of-stock' as const,
      icon: XCircle,
      label: 'Out of Stock',
      count: outOfStockProducts.length,
      bg: 'bg-red-50',
      text: 'text-red-700',
      products: outOfStockProducts,
    },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200"
      >
        <BarChart2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        Stock Overview
        <ChevronDown className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 w-[95vw] sm:w-[380px] max-w-[95vw] bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.08)] p-3 sm:p-4 z-[200] mt-2 max-h-[60vh] overflow-y-auto">
          {tabs.map((tab) => {
            const groupedProducts = groupProductsByCategory(tab.products);
            const sortedCategories = Object.keys(groupedProducts).sort();
            return (
              <div key={tab.id} className="mb-2 last:mb-0">
                <button
                  onClick={() => setExpandedTab(expandedTab === tab.id ? null : tab.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg ${tab.bg} ${tab.text} font-medium text-sm transition-colors`}
                >
                  <div className="flex items-center gap-2">
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    <span className="opacity-75">({tab.count})</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedTab === tab.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedTab === tab.id && (
                  <div className="mt-2 max-h-[250px] overflow-y-auto scrollbar-thin">
                    {sortedCategories.map((category) => (
                      <div key={category} className="mb-2 last:mb-0">
                        <div className="px-2 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-t-lg">
                          {category} ({groupedProducts[category].length} products)
                        </div>
                        <div className="space-y-1 px-2 py-1 bg-gray-50 rounded-b-lg">
                          {groupedProducts[category].map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center justify-between py-1.5"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-indigo-50 text-indigo-700 flex-shrink-0">
                                  {product.category}
                                </span>
                              </div>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${getStockBadgeStyle(product.stock)}`}>
                                {product.stock}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    {sortedCategories.length === 0 && (
                      <div className="py-4 text-center text-sm text-gray-500">
                        No products in this category
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500 text-center">
              Total inventory: {totalUnits} units across {products.length} products
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
