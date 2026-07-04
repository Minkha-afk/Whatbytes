'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ChevronLeft, ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import StarRating from '@/components/ui/StarRating';
import QuantitySelector from '@/components/ui/QuantitySelector';

const sampleReviews = [
  {
    name: 'Alex Johnson',
    rating: 5,
    comment:
      'Excellent quality and exactly as described. Shipping was quick and the packaging was great. Highly recommend!',
  },
  {
    name: 'Priya Sharma',
    rating: 4,
    comment:
      'Great value for the price. Works perfectly and looks even better in person.',
  },
  {
    name: 'Marcus Lee',
    rating: 5,
    comment: 'Exceeded my expectations. Would happily buy from this store again.',
  },
];

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-blue-600"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to products
      </Link>

      <div className="grid grid-cols-1 gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:grid-cols-2">
        {/* Image section */}
        <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Details section */}
        <div className="flex flex-col">
          <span className="mb-3 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          <div className="mt-2">
            <StarRating
              rating={product.rating}
              reviews={product.reviews}
              showCount
            />
          </div>
          <p className="mt-4 text-3xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            {product.description}
          </p>

          <div className="mt-6">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Quantity
            </span>
            <QuantitySelector value={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </>
              )}
            </button>
            <span className="text-sm text-gray-500">
              Subtotal:{' '}
              <span className="font-semibold text-gray-800">
                {formatPrice(product.price * quantity)}
              </span>
            </span>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 text-sm">
            <div>
              <dt className="text-gray-500">Brand</dt>
              <dd className="font-medium text-gray-800">{product.brand}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Category</dt>
              <dd className="font-medium text-gray-800">{product.category}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Reviews section */}
      <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} />
            <span className="text-sm text-gray-500">
              {product.rating} out of 5 ({product.reviews} reviews)
            </span>
          </div>
        </div>
        <ul className="space-y-5">
          {sampleReviews.map((review) => (
            <li
              key={review.name}
              className="border-b border-gray-100 pb-5 last:border-0 last:pb-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{review.name}</span>
                <StarRating rating={review.rating} />
              </div>
              <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
