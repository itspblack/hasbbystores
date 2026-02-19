
export enum Category {
  GROCERIES = 'Groceries',
  FRESH_PRODUCE = 'Fresh Produce',
  PROTEINS = 'Proteins',
  SNACKS = 'Snacks',
  BEVERAGES = 'Beverages',
  HOUSEHOLD = 'Household Essentials'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  stock: number;
  unit: string;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Paid' | 'Processing' | 'Delivered' | 'Cancelled';
  date: string;
  address: string;
}

export interface SalesData {
  name: string;
  value: number;
}
