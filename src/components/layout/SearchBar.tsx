'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get('search') ?? '');

  // Keep the input in sync when the URL search param changes externally
  // (e.g. navigating back/forward or clearing filters).
  useEffect(() => {
    setValue(searchParams.get('search') ?? '');
  }, [searchParams]);

  const commit = (term: string) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    const trimmed = term.trim();
    if (trimmed) params.set('search', trimmed);
    else params.delete('search');
    const query = params.toString();
    // Search always displays results on the home listing page.
    router.push(query ? `/?${query}` : '/');
  };

  // Debounced live search while typing.
  useEffect(() => {
    const current = searchParams.get('search') ?? '';
    if (value.trim() === current) return;
    const handler = setTimeout(() => commit(value), 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    commit(value);
  };

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search for products..."
          aria-label="Search for products"
          className="w-full rounded-md border border-transparent bg-white py-2.5 pl-10 pr-4 text-sm text-gray-800 shadow-sm outline-none placeholder:text-gray-400 focus:border-brand-light focus:ring-2 focus:ring-brand-light/40"
        />
      </div>
    </form>
  );
}
