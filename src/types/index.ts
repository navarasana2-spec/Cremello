export type ProductCategory =
  | 'all'
  | 'croissants-danish'
  | 'cakes-pastries'
  | 'cheesecakes'
  | 'tiramisu-specialty'
  | 'japanese-icecream'
  | 'icecream-sundaes'
  | 'burgers'
  | 'brownies-cookies'
  | 'coffee-beverages';

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  badge?: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // in INR (₹)
  description: string;
  longDescription: string;
  image: string;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  dietary: {
    isVegetarian: boolean;
    isEggless: boolean;
    containsNuts: boolean;
    isGlutenFree?: boolean;
  };
  tastingNotes: string[];
  ingredients: string[];
  servings?: string;
  weight?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customization?: string;
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
  minOrder: number;
  description: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'general' | 'catering' | 'celebration-cake' | 'franchise' | 'feedback';
  message: string;
}

export interface TableReservation {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  occasion?: string;
}
