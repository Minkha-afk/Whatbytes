import type { Product, ProductFilters } from '@/types';

/** Format a number as a USD price string, e.g. 99 -> "$99". */
export function formatPrice(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

/**
 * Apply category, price range and search filters to a product list.
 * All matching is case-insensitive; search matches name, description and brand.
 */
export function filterProducts(
  products: Product[],
  { category, minPrice, maxPrice, search }: ProductFilters
): Product[] {
  const normalizedCategory = category.toLowerCase();
  const query = search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      normalizedCategory === 'all' ||
      product.category.toLowerCase() === normalizedCategory;

    const matchesPrice =
      product.price >= minPrice && product.price <= maxPrice;

    const matchesSearch =
      query === '' ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);

    return matchesCategory && matchesPrice && matchesSearch;
  });
}

/**
 * Parse a "min-max" price string (e.g. "0-500") into numeric bounds,
 * falling back to the provided defaults when the value is missing/invalid.
 */
export function parsePriceRange(
  value: string | undefined,
  defaultMin: number,
  defaultMax: number
): { minPrice: number; maxPrice: number } {
  if (!value) return { minPrice: defaultMin, maxPrice: defaultMax };
  const [minStr, maxStr] = value.split('-');
  const minPrice = Number(minStr);
  const maxPrice = Number(maxStr);
  return {
    minPrice: Number.isFinite(minPrice) ? minPrice : defaultMin,
    maxPrice: Number.isFinite(maxPrice) ? maxPrice : defaultMax,
  };
}
