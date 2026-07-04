import { PackageSearch } from 'lucide-react';
import type { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
        <PackageSearch className="mb-3 h-12 w-12 text-gray-400" />
        <p className="text-lg font-semibold text-gray-800">No products found</p>
        <p className="mt-1 max-w-sm text-sm text-gray-500">
          We couldn&apos;t find anything matching your filters. Try adjusting the
          category, price range or search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
