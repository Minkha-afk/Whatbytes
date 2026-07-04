import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductById, products } from '@/data/products';
import ProductDetail from '@/components/product/ProductDetail';
import ProductGrid from '@/components/product/ProductGrid';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Pre-render a static page for every product at build time.
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Product not found — Whatbytes Store' };
  return {
    title: `${product.name} — Whatbytes Store`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  // Show up to three other products from the same category as suggestions.
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)
    .map((p) => ({ ...p, featured: false }));

  return (
    <>
      <ProductDetail product={product} />
      {related.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            You may also like
          </h2>
          <ProductGrid products={related} />
        </div>
      )}
    </>
  );
}
