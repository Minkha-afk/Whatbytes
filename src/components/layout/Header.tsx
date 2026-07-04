import Link from 'next/link';
import { Suspense } from 'react';
import { User } from 'lucide-react';
import SearchBar from './SearchBar';
import CartButton from './CartButton';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-brand text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight"
          aria-label="Whatbytes home"
        >
          Logo
        </Link>

        <div className="order-3 w-full sm:order-none sm:w-auto sm:flex-1 sm:px-4">
          <Suspense
            fallback={<div className="h-11 w-full rounded-md bg-white/90" />}
          >
            <SearchBar />
          </Suspense>
        </div>

        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <CartButton />
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15"
            aria-hidden="true"
          >
            <User className="h-5 w-5" />
          </span>
        </div>
      </div>
    </header>
  );
}
