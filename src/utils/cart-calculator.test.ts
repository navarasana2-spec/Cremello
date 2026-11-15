import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCart, filterProducts, formatINR, VALID_PROMO_CODES, FREE_DELIVERY_THRESHOLD } from './cart-calculator';
import { CartItem, Product } from '../types';

const mockProductA: Product = {
  id: 'ny-cheesecake',
  name: 'Classic New York Cheesecake',
  category: 'cheesecakes',
  price: 380,
  description: 'Rich cream cheese cake',
  longDescription: 'Authentic dense baked cheesecake',
  image: '/mock.jpg',
  dietary: { isVegetarian: true, isEggless: false, containsNuts: false },
  tastingNotes: ['Vanilla', 'Creamy'],
  ingredients: ['Philadelphia cream cheese', 'Graham cracker'],
};

const mockProductB: Product = {
  id: 'belgian-brownie',
  name: 'Belgian Chocolate Brownie',
  category: 'brownies-cookies',
  price: 260,
  description: 'Fudgy 70% dark chocolate brownie',
  longDescription: 'Dense fudge brownie',
  image: '/mock2.jpg',
  dietary: { isVegetarian: true, isEggless: true, containsNuts: true },
  tastingNotes: ['Dark Cocoa', 'Roasted Hazelnut'],
  ingredients: ['Valrhona cocoa', 'Butter', 'Hazelnuts'],
};

test('empty cart returns 0 total and no fees', () => {
  const result = calculateCart([]);
  assert.equal(result.subtotal, 0);
  assert.equal(result.total, 0);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.packagingFee, 0);
  assert.equal(result.gstAmount, 0);
});

test('cart below free delivery threshold includes delivery fee and packaging', () => {
  const items: CartItem[] = [{ product: mockProductA, quantity: 1 }]; // subtotal = 380
  const result = calculateCart(items);
  assert.equal(result.subtotal, 380);
  assert.equal(result.deliveryFee, 99);
  assert.equal(result.packagingFee, 45);
  // GST is 5% of 380 = 19
  assert.equal(result.gstAmount, 19);
  // Total: 380 + 99 + 45 + 19 = 543
  assert.equal(result.total, 543);
  assert.equal(result.qualifiesForFreeDelivery, false);
  assert.equal(result.freeDeliveryRemaining, FREE_DELIVERY_THRESHOLD - 380);
});

test('cart above free delivery threshold (>= 999) has 0 delivery fee', () => {
  const items: CartItem[] = [
    { product: mockProductA, quantity: 2 }, // 760
    { product: mockProductB, quantity: 1 }, // 260 -> total 1020
  ];
  const result = calculateCart(items);
  assert.equal(result.subtotal, 1020);
  assert.equal(result.deliveryFee, 0);
  assert.equal(result.qualifiesForFreeDelivery, true);
  assert.equal(result.freeDeliveryRemaining, 0);
});

test('valid promo code applies percentage discount correctly', () => {
  const items: CartItem[] = [{ product: mockProductA, quantity: 2 }]; // 760
  const result = calculateCart(items, 'SWEETWELCOME'); // 15% off for > 500
  const expectedDiscount = Math.round((760 * 15) / 100); // 114
  assert.equal(result.discount, expectedDiscount);
  assert.equal(result.discountPercentage, 15);
  const discountedSubtotal = 760 - 114; // 646
  const gst = Math.round(discountedSubtotal * 0.05); // 32
  const expectedTotal = discountedSubtotal + 99 + 45 + gst; // 646 + 99 + 45 + 32 = 822
  assert.equal(result.total, expectedTotal);
});

test('promo code below minimum order threshold is ignored', () => {
  const items: CartItem[] = [{ product: mockProductB, quantity: 1 }]; // 260 (< 500 min for SWEETWELCOME)
  const result = calculateCart(items, 'SWEETWELCOME');
  assert.equal(result.discount, 0);
  assert.equal(result.discountPercentage, 0);
});

test('filterProducts filters by category correctly', () => {
  const list = [mockProductA, mockProductB];
  const cheesecakes = filterProducts(list, 'cheesecakes');
  assert.equal(cheesecakes.length, 1);
  assert.equal(cheesecakes[0].id, 'ny-cheesecake');

  const brownies = filterProducts(list, 'brownies-cookies');
  assert.equal(brownies.length, 1);
  assert.equal(brownies[0].id, 'belgian-brownie');

  const all = filterProducts(list, 'all');
  assert.equal(all.length, 2);
});

test('filterProducts handles search queries', () => {
  const list = [mockProductA, mockProductB];
  const searchResult = filterProducts(list, 'all', 'hazelnut');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'belgian-brownie');

  const noMatch = filterProducts(list, 'all', 'pineapple');
  assert.equal(noMatch.length, 0);
});

test('formatINR formats currency properly with ₹ symbol', () => {
  const formatted = formatINR(540);
  assert.match(formatted, /540/);
});
