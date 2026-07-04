import Link from 'next/link';
import { PackageX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <PackageX className="mb-4 h-14 w-14 text-gray-400" />
      <h1 className="text-3xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 max-w-md text-gray-600">
        The page or product you&apos;re looking for doesn&apos;t exist or may
        have been removed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-md bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
      >
        Back to shop
      </Link>
    </div>
  );
}
