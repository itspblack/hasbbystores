
import { Category, Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Long Grain Rice (Mama Gold)',
    price: 85000,
    category: Category.GROCERIES,
    description: 'High quality long grain parboiled rice. Clean and stone-free.',
    image: 'https://picsum.photos/seed/rice/400/400',
    stock: 50,
    unit: '50kg Bag',
    isFeatured: true
  },
  {
    id: '2',
    name: 'Yellow Garri (Ijebu)',
    price: 4500,
    category: Category.GROCERIES,
    description: 'Fine texture, sour and crispy yellow garri. Perfect for drinking or Eba.',
    image: 'https://picsum.photos/seed/garri/400/400',
    stock: 100,
    unit: 'Paint Bucket',
    isFeatured: true
  },
  {
    id: '3',
    name: 'Whole Frozen Chicken',
    price: 12000,
    category: Category.PROTEINS,
    description: 'Freshly dressed whole chicken. Average weight 1.5kg - 2kg.',
    image: 'https://picsum.photos/seed/chicken/400/400',
    stock: 30,
    unit: 'Per Bird'
  },
  {
    id: '4',
    name: 'Palm Oil (Pure)',
    price: 6500,
    category: Category.GROCERIES,
    description: 'Fresh, unadulterated red palm oil from the east.',
    image: 'https://picsum.photos/seed/palmoil/400/400',
    stock: 200,
    unit: '5 Litres'
  },
  {
    id: '5',
    name: 'Fresh Habanero Pepper (Atarodo)',
    price: 1500,
    category: Category.FRESH_PRODUCE,
    description: 'Very spicy fresh red habanero peppers.',
    image: 'https://picsum.photos/seed/pepper/400/400',
    stock: 40,
    unit: 'Small Bowl'
  },
  {
    id: '6',
    name: 'Puna Yam (Large)',
    price: 3500,
    category: Category.FRESH_PRODUCE,
    description: 'Sweet and floury Puna yam from Benue state.',
    image: 'https://picsum.photos/seed/yam/400/400',
    stock: 80,
    unit: 'Per Tuber',
    isFeatured: true
  },
  {
    id: '7',
    name: 'Maltina (Can)',
    price: 7500,
    category: Category.BEVERAGES,
    description: 'Refreshing non-alcoholic malt drink.',
    image: 'https://picsum.photos/seed/malt/400/400',
    stock: 150,
    unit: 'Pack of 12'
  },
  {
    id: '8',
    name: 'Honey Beans (Oloyin)',
    price: 5200,
    category: Category.GROCERIES,
    description: 'Sweet honey beans, easy to cook and stone-free.',
    image: 'https://picsum.photos/seed/beans/400/400',
    stock: 60,
    unit: 'Paint Bucket'
  },
  {
    id: '9',
    name: 'Beef (Assorted)',
    price: 8000,
    category: Category.PROTEINS,
    description: 'Fresh mixed beef cuts including Shaki, Liver, and Muscle.',
    image: 'https://picsum.photos/seed/beef/400/400',
    stock: 25,
    unit: 'Per KG'
  },
  {
    id: '10',
    name: 'Chin Chin (Crunchy)',
    price: 2500,
    category: Category.SNACKS,
    description: 'Homemade milky and crunchy chin chin.',
    image: 'https://picsum.photos/seed/chinchin/400/400',
    stock: 120,
    unit: 'Large Jar'
  }
];

export const CATEGORIES = Object.values(Category);

export const COLORS = {
  primary: '#047857', // Emerald 700
  secondary: '#F59E0B', // Amber 500
  accent: '#DC2626', // Red 600
  background: '#F9FAFB'
};
