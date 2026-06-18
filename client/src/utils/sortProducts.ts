import type { SortOption } from '../components/SortDropdown';
import type { Product } from '../types/product';

export function sortProducts(products: Product[], sortOption: SortOption): Product[] {
  if (sortOption === 'default') {
    return products;
  }

  const sorted = [...products];

  switch (sortOption) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sorted;
  }
}
