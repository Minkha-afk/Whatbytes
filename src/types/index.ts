export type Category = 'All' | 'Electronics' | 'Clothing' | 'Home';

export type ProductCategory = Exclude<Category, 'All'>;

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  brand: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  featured?: boolean;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export interface ProductFilters {
  category: string;
  minPrice: number;
  maxPrice: number;
  search: string;
}
