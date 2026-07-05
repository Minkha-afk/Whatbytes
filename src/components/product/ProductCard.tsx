'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import StarRating from '@/components/ui/StarRating';
import QuantitySelector from '@/components/ui/QuantitySelector';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items, updateQuantity } = useCart();
  const href = `/product/${product.id}`;

  const quantity = items.find((i) => i.id === product.id)?.quantity ?? 0;

  // Once the product is in the cart, swap the "Add to Cart" button for a
  // quantity stepper so the count is visible and can be adjusted in place.
  // Decreasing below 1 removes the item (handled by updateQuantity).
  const cartControl =
    quantity > 0 ? (
      <div className="flex items-center gap-2">
        <QuantitySelector
          value={quantity}
          min={0}
          onChange={(q) => updateQuantity(product.id, q)}
        />
        <span className="text-sm text-gray-500">in cart</span>
      </div>
    ) : (
      <button
        type="button"
        onClick={() => addToCart(product)}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        <ShoppingCart className="h-4 w-4" />
        Add to Cart
      </button>
    );

  // Featured card: a wide horizontal layout that spans two columns on desktop.
  if (product.featured) {
    return (
      <article className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2 lg:flex-row lg:gap-6">
        <Link
          href={href}
          className="relative mb-4 block h-56 w-full flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 lg:mb-0 lg:h-auto lg:w-2/5"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </Link>

        <div className="flex flex-1 flex-col">
          <Link href={href}>
            <h3 className="text-2xl font-bold text-gray-900 hover:text-blue-600">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
          <div className="mt-2">
            <StarRating
              rating={product.rating}
              reviews={product.reviews}
              showCount
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>
          <p className="mt-3 text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Category:</span>{' '}
            {product.category}
          </p>
          <div className="mt-4 flex justify-end">{cartControl}</div>
        </div>
      </article>
    );
  }

  // Standard card.
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={href}
        className="relative mb-3 block aspect-[4/3] overflow-hidden rounded-lg bg-gray-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>

      <Link href={href}>
        <h3 className="font-semibold text-gray-900 hover:text-blue-600">
          {product.name}
        </h3>
      </Link>
      <p className="mt-1 mb-3 text-lg font-bold text-gray-900">
        {formatPrice(product.price)}
      </p>
      <div className="mt-auto">{cartControl}</div>
    </article>
  );
}
