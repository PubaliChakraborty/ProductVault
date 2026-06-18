import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Package, Plus, MinusCircle, Trash2, PlusCircle } from 'lucide-react';

import { ApiError, createProduct, fetchProducts, updateProductStock, deleteProduct } from './api/products';

import { CATEGORIES, type CreateProductInput, type Product } from './types/product';

import { AddProductModal } from './components/AddProductModal';
import { DeductStockModal } from './components/DeductStockModal';
import { AddStockModal } from './components/AddStockModal';
import { DeleteProductModal } from './components/DeleteProductModal';
import { DropdownMenu } from './components/DropdownMenu';

import { CategoryFilter } from './components/CategoryFilter';

import { EmptyState } from './components/EmptyState';

import { InStockToggle } from './components/InStockToggle';

import { LoadingScreen } from './components/LoadingScreen';

import { LoadingSkeleton } from './components/LoadingSkeleton';

import { ProductGrid } from './components/ProductGrid';

import { SearchBar } from './components/SearchBar';

import { SortDropdown, type SortOption } from './components/SortDropdown';

import { StockOverviewDropdown } from './components/StockOverviewDropdown';

import { ToastContainer, useToast } from './components/Toast';

import { sortProducts } from './utils/sortProducts';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deductModalOpen, setDeductModalOpen] = useState(false);
  const [addStockModalOpen, setAddStockModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const { toasts, addToast, removeToast } = useToast();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const loadProducts = useCallback(async () => {
    try {
      console.log('Calling fetchProducts');
      const data = await fetchProducts();
      console.log('Got data:', data);
      setProducts(data);
    } catch (err) {
      console.error('Error loading products:', err);
      const message = err instanceof ApiError ? err.message : 'Failed to load products';
      addToast('error', message);
    }
  }, [addToast]);

  useEffect(() => {
    loadProducts().finally(() => setLoading(false));
  }, [loadProducts]);

  useEffect(() => {
    if (!loading) {
      setLoaderFading(true);
      const timer = setTimeout(() => setLoaderVisible(false), 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  const suggestionPool = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = !categoryFilter || p.category === categoryFilter;
      const matchesStock = !inStockOnly || p.stock > 0;
      return matchesCategory && matchesStock;
    });
  }, [products, categoryFilter, inStockOnly]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const matchesSearch = !query || p.name.toLowerCase().includes(query);
      const matchesCategory = !categoryFilter || p.category === categoryFilter;
      const matchesStock = !inStockOnly || p.stock > 0;
      return matchesSearch && matchesCategory && matchesStock;
    });

    return sortProducts(filtered, sortOption);
  }, [products, searchQuery, categoryFilter, inStockOnly, sortOption]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT';

      if (e.key === '/' && !isInput && !addModalOpen && !deductModalOpen && !addStockModalOpen && !deleteModalOpen) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [addModalOpen, deductModalOpen, addStockModalOpen, deleteModalOpen]);

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const handleClearFilters = () => {
    setCategoryFilter('');
    setInStockOnly(false);
    setSortOption('default');
  };

  const handleAddProduct = async (data: CreateProductInput) => {
    try {
      const newProduct = await createProduct(data);
      setProducts((prev) => [newProduct, ...prev]);
      addToast('success', `"${newProduct.name}" added successfully!`);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.details?.join(', ') || err.message
          : 'Failed to add product';
      addToast('error', message);
      throw err;
    }
  };

  const handleStockUpdate = async (productId: number, newStock: number) => {
    try {
      const updatedProduct = await updateProductStock(productId, newStock);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? updatedProduct : p))
      );
      const product = updatedProduct;
      addToast('success', `Stock updated: ${product.name} → ${product.stock} units`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to update stock';
      addToast('error', message);
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
      await deleteProduct(productId);
      const deletedProduct = products.find((p) => p.id === productId);
      if (deletedProduct) {
        addToast('success', `Product deleted successfully: ${deletedProduct.name}`);
      }
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to delete product';
      addToast('error', message);
    }
  };

  return (
    <div className="app-container flex flex-col h-screen bg-gray-50">
      <LoadingScreen visible={loaderVisible} fading={loaderFading} />

      <header className="z-[100] flex flex-col sm:flex-row items-start sm:items-center justify-between w-full max-w-full px-3 sm:px-6 py-2 sm:py-4 bg-violet-50 border-b border-violet-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex-shrink-0 gap-2 sm:gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <Package className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 flex-shrink-0" strokeWidth={2} />
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold leading-tight">
              <span className="text-gray-900">Product</span>
              <span className="text-violet-600">Vault</span>
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5 hidden sm:block">
              Search and manage your product catalog
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <StockOverviewDropdown products={products} />

          <DropdownMenu 
            label="Manage Stock"
            buttonClass="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200"
          >
            <button
              onClick={() => {
                setAddStockModalOpen(true);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-green-600" />
              Add Stock
            </button>
            <button
              onClick={() => {
                setDeductModalOpen(true);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2"
            >
              <MinusCircle className="w-4 h-4 text-red-600" />
              Deduct Stock
            </button>
          </DropdownMenu>

          <DropdownMenu 
            label="Manage Products"
            buttonClass="inline-flex items-center gap-2 border border-violet-200 bg-violet-50 hover:bg-violet-100 text-violet-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200"
          >
            <button
              onClick={() => {
                setAddModalOpen(true);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-indigo-600" />
              Add Product
            </button>
            <button
              onClick={() => {
                setDeleteModalOpen(true);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
              Delete Product
            </button>
          </DropdownMenu>
        </div>
      </header>

      <div className="w-full max-w-full px-4 sm:px-6 py-2.5 flex-shrink-0 bg-slate-50 border-b border-slate-100">
        <div className="w-full max-w-full mb-2">
          <SearchBar
            ref={searchInputRef}
            value={searchQuery}
            onChange={setSearchQuery}
            suggestionPool={suggestionPool}
            categoryFilter={categoryFilter}
            inStockOnly={inStockOnly}
          />
        </div>
        <div className="flex flex-nowrap overflow-x-auto gap-2 scrollbar-hide w-full max-w-full sm:flex-wrap sm:overflow-visible">
          <InStockToggle checked={inStockOnly} onChange={setInStockOnly} />
          <CategoryFilter
            value={categoryFilter}
            onChange={setCategoryFilter}
            categories={[...CATEGORIES]}
          />
          <SortDropdown value={sortOption} onChange={setSortOption} />
        </div>
      </div>

      <main className="w-full max-w-full px-4 sm:px-6 py-6 box-border flex-1 overflow-y-auto">
        {!loading && (
          <p className="text-sm text-slate-500 mb-4">
            Showing <span className="font-medium text-slate-700">{filteredProducts.length}</span>
            {' '}of{' '}
            <span className="font-medium text-slate-700">{products.length}</span> products
            {searchQuery.trim() && (
              <> for &ldquo;<span className="font-medium text-slate-700">{searchQuery}</span>&rdquo;</>
            )}
            {categoryFilter && (
              <> in <span className="font-medium text-slate-700">{categoryFilter}</span></>
            )}
            {inStockOnly && <> (in stock only)</>}
          </p>
        )}

        {loading && !loaderVisible ? (
          <LoadingSkeleton />
        ) : !loading && filteredProducts.length === 0 ? (
          <EmptyState
            searchQuery={searchQuery}
            category={categoryFilter}
            inStockOnly={inStockOnly}
            onClearSearch={handleClearSearch}
            onClearFilters={handleClearFilters}
          />
        ) : (
          <ProductGrid products={filteredProducts} searchQuery={searchQuery} />
        )}
      </main>

      <AddProductModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddProduct}
      />

      <DeductStockModal
        isOpen={deductModalOpen}
        onClose={() => setDeductModalOpen(false)}
        products={products}
        onSubmit={handleStockUpdate}
      />

      <AddStockModal
        isOpen={addStockModalOpen}
        onClose={() => setAddStockModalOpen(false)}
        products={products}
        onSubmit={handleStockUpdate}
      />

      <DeleteProductModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        products={products}
        onSubmit={handleDeleteProduct}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}