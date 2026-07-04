import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'Whatbytes Store',
  description:
    'A responsive product listing store built with Next.js and Tailwind CSS.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="flex min-h-screen flex-col">{children}</div>
        </CartProvider>
      </body>
    </html>
  );
}
