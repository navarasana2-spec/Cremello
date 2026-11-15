import { CartItem, Product, ProductCategory, PromoCode } from '../types';

export const VALID_PROMO_CODES: Record<string, PromoCode> = {
  SWEETWELCOME: {
    code: 'SWEETWELCOME',
    discountPercentage: 15,
    minOrder: 500,
    description: '15% off on your first order above ₹500',
  },
  CREMELLO10: {
    code: 'CREMELLO10',
    discountPercentage: 10,
    minOrder: 350,
    description: '10% off on all artisanal delicacies',
  },
  CHEFSECRET: {
    code: 'CHEFSECRET',
    discountPercentage: 20,
    minOrder: 1200,
    description: '20% celebratory discount on luxury boxes',
  },
  PIXARCHEF15: {
    code: 'PIXARCHEF15',
    discountPercentage: 15,
    minOrder: 400,
    description: '15% Gelato Chef 3D arcade winner reward',
  },
};

export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_FEE = 99;
export const PACKAGING_FEE = 45;
export const GST_RATE = 0.05; // 5% GST for bakery & food services in India

export interface CartCalculationResult {
  subtotal: number;
  discount: number;
  discountPercentage: number;
  deliveryFee: number;
  packagingFee: number;
  gstAmount: number;
  total: number;
  freeDeliveryRemaining: number;
  qualifiesForFreeDelivery: boolean;
}

export function calculateCart(items: CartItem[], appliedPromoCode: string | null = null): CartCalculationResult {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discount = 0;
  let discountPercentage = 0;

  if (appliedPromoCode) {
    const promo = VALID_PROMO_CODES[appliedPromoCode.trim().toUpperCase()];
    if (promo && subtotal >= promo.minOrder) {
      discountPercentage = promo.discountPercentage;
      discount = Math.round((subtotal * promo.discountPercentage) / 100);
    }
  }

  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryFee = items.length === 0 ? 0 : qualifiesForFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const packagingFee = items.length === 0 ? 0 : PACKAGING_FEE;

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const gstAmount = Math.round(discountedSubtotal * GST_RATE);
  const total = items.length === 0 ? 0 : discountedSubtotal + deliveryFee + packagingFee + gstAmount;

  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return {
    subtotal,
    discount,
    discountPercentage,
    deliveryFee,
    packagingFee,
    gstAmount,
    total,
    freeDeliveryRemaining,
    qualifiesForFreeDelivery,
  };
}

export function filterProducts(
  products: Product[],
  category: ProductCategory = 'all',
  searchQuery: string = '',
  dietaryFilter: 'all' | 'eggless' | 'nut-free' = 'all'
): Product[] {
  return products.filter((product) => {
    // Category match
    if (category !== 'all' && product.category !== category) {
      return false;
    }

    // Dietary match
    if (dietaryFilter === 'eggless' && !product.dietary.isEggless) {
      return false;
    }
    if (dietaryFilter === 'nut-free' && product.dietary.containsNuts) {
      return false;
    }

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const nameMatch = product.name.toLowerCase().includes(q);
      const descMatch = product.description.toLowerCase().includes(q);
      const notesMatch = product.tastingNotes.some((t) => t.toLowerCase().includes(q));
      const ingredientsMatch = product.ingredients.some((i) => i.toLowerCase().includes(q));
      if (!nameMatch && !descMatch && !notesMatch && !ingredientsMatch) {
        return false;
      }
    }

    return true;
  });
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
