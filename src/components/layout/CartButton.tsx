'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartButton() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Cart with ${totalItems} item${totalItems === 1 ? '' : 's'}`}
      className="relative flex items-center gap-2 rounded-md bg-brand-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark/80"
    >
      <ShoppingCart className="h-5 w-5" />
      <span>Cart</span>
      {totalItems > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-brand-dark">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
