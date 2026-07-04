import FilterSidebar from '@/components/filters/FilterSidebar';
import ProductGrid from '@/components/product/ProductGrid';
import { products, PRICE_MIN, PRICE_MAX } from '@/data/products';
import { filterProducts, parsePriceRange } from '@/lib/utils';

interface HomeProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? '';
}

export default async function Home({ searchParams }: HomeProps) {
  const sp = await searchParams;
  const category = firstValue(sp.category) || 'all';
  const search = firstValue(sp.search);
  const { minPrice, maxPrice } = parsePriceRange(
    firstValue(sp.price),
    PRICE_MIN,
    PRICE_MAX
  );

  const filtered = filterProducts(products, {
    category,
    minPrice,
    maxPrice,
    search,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-6 lg:flex-row">
        <FilterSidebar category={category} maxPrice={maxPrice} search={search} />

        <section className="flex-1">
          <div className="mb-4 flex items-baseline justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Product Listing</h1>
            <span className="text-sm text-gray-500">
              {filtered.length} product{filtered.length === 1 ? '' : 's'}
            </span>
          </div>
          <ProductGrid products={filtered} />
        </section>
      </div>
    </div>
  );
}
