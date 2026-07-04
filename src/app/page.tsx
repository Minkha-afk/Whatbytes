import FilterSidebar from '@/components/filters/FilterSidebar';
import { products, PRICE_MIN, PRICE_MAX } from '@/data/products';
import { filterProducts, formatPrice, parsePriceRange } from '@/lib/utils';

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
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            Product Listing
          </h1>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <h2 className="font-semibold text-gray-900">{product.name}</h2>
                <p className="text-gray-700">{formatPrice(product.price)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
