import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  searchQuery: string;
}

export function ProductGrid({ products, searchQuery }: ProductGridProps) {
  return (
    <div className="card-grid grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 w-full max-w-full">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          searchQuery={searchQuery}
          index={index}
        />
      ))}
    </div>
  );
}
