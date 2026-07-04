'use client';

import { useEffect, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useRouter } from 'next/navigation';
import { categories, PRICE_MIN, PRICE_MAX } from '@/data/products';
import { formatPrice } from '@/lib/utils';

interface FilterSidebarProps {
  category: string;
  maxPrice: number;
  search: string;
}

export default function FilterSidebar({
  category,
  maxPrice,
  search,
}: FilterSidebarProps) {
  const router = useRouter();
  // Local state gives the slider a smooth drag before committing to the URL.
  const [price, setPrice] = useState(maxPrice);

  useEffect(() => {
    setPrice(maxPrice);
  }, [maxPrice]);

  const selected = (category || 'all').toLowerCase();

  const pushFilters = (nextCategory: string, nextMaxPrice: number) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (nextCategory !== 'all') params.set('category', nextCategory);
    if (nextMaxPrice < PRICE_MAX) {
      params.set('price', `${PRICE_MIN}-${nextMaxPrice}`);
    }
    const query = params.toString();
    router.push(query ? `/?${query}` : '/');
  };

  const handleCategory = (value: string) => {
    pushFilters(value.toLowerCase(), price);
  };

  const commitPrice = (value: number) => {
    pushFilters(selected, value);
  };

  return (
    <aside className="w-full lg:w-64 lg:flex-shrink-0">
      <div className="rounded-xl bg-brand p-5 text-white shadow-sm">
        <h2 className="mb-5 text-xl font-bold">Filters</h2>

        {/* Category filter */}
        <section className="mb-6">
          <h3 className="mb-3 text-base font-semibold">Category</h3>
          <div className="space-y-2.5">
            {categories.map((c) => {
              const value = c.toLowerCase();
              return (
                <label
                  key={c}
                  className="flex cursor-pointer items-center gap-2.5 text-sm"
                >
                  <input
                    type="radio"
                    name="category"
                    value={value}
                    checked={selected === value}
                    onChange={() => handleCategory(value)}
                    className="h-4 w-4 accent-white"
                  />
                  <span>{c}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Price range filter */}
        <section>
          <h3 className="mb-3 text-base font-semibold">Price</h3>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={10}
            value={price}
            aria-label="Maximum price"
            onChange={(e) => setPrice(Number(e.target.value))}
            onPointerUp={(e: PointerEvent<HTMLInputElement>) =>
              commitPrice(Number((e.target as HTMLInputElement).value))
            }
            onKeyUp={(e: KeyboardEvent<HTMLInputElement>) =>
              commitPrice(Number((e.target as HTMLInputElement).value))
            }
            className="price-slider"
          />
          <div className="mt-2 flex justify-between text-sm text-white/90">
            <span>{formatPrice(PRICE_MIN)}</span>
            <span>{formatPrice(price)}</span>
          </div>
        </section>
      </div>
    </aside>
  );
}
