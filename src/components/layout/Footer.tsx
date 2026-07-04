import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const socialLinks = [
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'Twitter', href: '#', Icon: Twitter },
  { label: 'Instagram', href: '#', Icon: Instagram },
];

const filterLinks = [
  { label: 'All', href: '/?category=all' },
  { label: 'Electronics', href: '/?category=electronics' },
  { label: 'Clothing', href: '/?category=clothing' },
  { label: 'Home', href: '/?category=home' },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Filters</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {filterLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">About Us</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="#" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand transition-colors hover:bg-brand-light"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-sm text-white/60">
          © 2024 American Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
