import type { Category, Product } from '@/types';

// Categories used by the sidebar filter.
export const categories: Category[] = ['All', 'Electronics', 'Clothing', 'Home'];

// Bounds used by the price range slider.
export const PRICE_MIN = 0;
export const PRICE_MAX = 1000;

export const products: Product[] = [
  {
    id: 1,
    name: 'Running Shoes',
    price: 99,
    category: 'Clothing',
    brand: 'Strider',
    rating: 4.5,
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    description:
      'Lightweight running shoes engineered for everyday comfort. A breathable knit upper and responsive foam midsole keep you moving mile after mile.',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 99,
    category: 'Electronics',
    brand: 'AudioMax',
    rating: 4.7,
    reviews: 342,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
    description:
      'Over-ear wireless headphones with active noise cancellation and up to 30 hours of battery life. Crisp highs, deep bass and a comfortable fit.',
  },
  {
    id: 3,
    name: 'Backpack',
    price: 129,
    category: 'Home',
    brand: 'Trekker',
    rating: 4.3,
    reviews: 87,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
    description:
      'A durable everyday backpack with a padded laptop sleeve, water-resistant fabric and plenty of organised storage for work or travel.',
  },
  {
    id: 4,
    name: 'Smartwatch',
    price: 249,
    category: 'Electronics',
    brand: 'PulseTech',
    rating: 4.6,
    reviews: 205,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
    description:
      'Track your workouts, heart rate and sleep with a bright always-on display. Water resistant and packed with smart notifications on your wrist.',
  },
  {
    id: 5,
    name: 'Sunglasses',
    price: 149,
    category: 'Clothing',
    brand: 'SunVeil',
    rating: 4.2,
    reviews: 64,
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=700&q=80',
    description:
      'Polarised sunglasses with 100% UV protection and a timeless design. Lightweight acetate frames that feel great all day long.',
  },
  {
    id: 6,
    name: 'Digital Camera',
    price: 499,
    category: 'Electronics',
    brand: 'OptiShot',
    rating: 4.8,
    reviews: 156,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80',
    description:
      'Capture stunning photos and 4K video with a compact mirrorless camera. Fast autofocus, interchangeable lenses and pro-grade image quality.',
  },
  {
    id: 7,
    name: 'T-shirt',
    price: 29,
    category: 'Clothing',
    brand: 'Everwear',
    rating: 4.1,
    reviews: 98,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
    description:
      'A soft, breathable 100% organic cotton t-shirt with a relaxed fit. An essential staple that pairs with everything in your wardrobe.',
  },
  {
    id: 8,
    name: 'Smartphone',
    price: 699,
    category: 'Electronics',
    brand: 'Nova',
    rating: 4.5,
    reviews: 512,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. A stunning edge-to-edge display, all-day battery and a pro camera system in a sleek glass body.',
  },
];

export function getProductById(id: string | number): Product | undefined {
  return products.find((p) => String(p.id) === String(id));
}
