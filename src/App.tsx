/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ScallopedWhySection } from './components/ScallopedWhySection';
import { CravingCatalogSection } from './components/CravingCatalogSection';
import { ShowcaseBottomSections } from './components/ShowcaseBottomSections';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { ReservationModal } from './components/ReservationModal';
import { CremelloGame3D } from './components/CremelloGame3D';
import { PRODUCTS } from './data/products';
import { CartItem, Product, ProductCategory } from './types';
import { filterProducts } from './utils/cart-calculator';
import { ChefVariant, GameMode } from './game/gelatoGameLogic';

const CART_STORAGE_KEY = 'cremello_cart_v1';

export default function App() {
  // Menu & Filtering State
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'eggless' | 'nut-free'>('all');

  // Modals & Drawers State
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Full-Viewport 3D Pixar Game Mode
  const [gameParams] = useState(() => {
    if (typeof window === 'undefined') return { active: false, autostart: false };
    const params = new URLSearchParams(window.location.search);
    const autostart = params.get('autostart') === '1';
    const active = autostart || params.get('mode') === 'game';
    return { active, autostart };
  });
  const [show3DGame, setShow3DGame] = useState<boolean>(gameParams.active);
  const [selectedChef, setSelectedChef] = useState<ChefVariant>('pistachio');
  const [selectedMode, setSelectedMode] = useState<GameMode>('order_rush');

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      { product: PRODUCTS[0], quantity: 1 },
      { product: PRODUCTS[1], quantity: 1 },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleLaunchGameWithOptions = (chef: ChefVariant, mode: GameMode) => {
    setSelectedChef(chef);
    setSelectedMode(mode);
    setShow3DGame(true);
  };

  const filteredProducts = filterProducts(PRODUCTS, activeCategory, '', dietaryFilter);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (show3DGame) {
    return (
      <CremelloGame3D
        autostart={gameParams.autostart}
        initialChef={selectedChef}
        initialMode={selectedMode}
        onExitToSite={() => setShow3DGame(false)}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen w-full cremello-pattern-bg py-0 sm:py-6 px-0 sm:px-6 lg:px-10 font-sans-body">
      {/* Crisp Centered Single-Page Editorial Sheet matching Reference Showcase */}
      <div className="max-w-[1160px] mx-auto bg-[#FFFDF9] text-[#1C1A19] shadow-[0_24px_64px_rgba(75,36,20,0.34)] overflow-hidden">
        <Header
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenReservation={() => setReservationOpen(true)}
          onScrollToSection={scrollToSection}
          onPlayGame={() => setShow3DGame(true)}
        />

        <main>
          {/* SUNLIT SKY HERO BANNER WITH THREE SIGNATURE HANDS */}
          <section
            aria-label="Cremello Hero Showcase"
            className="relative w-full overflow-hidden bg-[#82BEEA]"
          >
            <div className="relative h-[480px] sm:h-auto sm:aspect-[16/10] w-full">
              <img
                src="/src/assets/images/hero_cremello_sky_hands_1795534666286.jpg"
                alt="Hands lifting flaky golden butter croissant, truffle smash burger, and pistachio berry gelato against a bright blue sky"
                className="w-full h-full object-cover object-bottom"
                referrerPolicy="no-referrer"
              />

              {/* Subtle Top Sky Atmosphere Overlay for Crisp White Headline Contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-[#6AAFE6]/45 via-[#A5D3F4]/25 to-transparent pointer-events-none"
              />

              {/* Centered Headline + Subline + Dark Pill CTA positioned over Open Sky */}
              <div className="absolute inset-x-0 top-4 sm:top-10 lg:top-12 px-4 flex flex-col items-center text-center">
                <h1 className="font-groovy text-[2rem] sm:text-6xl lg:text-[4.25rem] uppercase text-white drop-shadow-[0_3px_14px_rgba(28,26,25,0.22)] [text-wrap:balance]">
                  Crave Better.
                  <br />
                  Taste Fresher.
                </h1>

                <p className="mt-1.5 sm:mt-3 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C1A19] max-w-[300px] sm:max-w-xl">
                  Croissants, Japanese soft-serve, gelato, cheesecakes, tiramisu &amp; burgers crafted daily.
                </p>

                <button
                  type="button"
                  onClick={() => scrollToSection('cravings')}
                  className="mt-3 sm:mt-5 px-6 sm:px-7 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-white bg-[#1C1A19] hover:bg-[#EA7612] rounded-full shadow-lg btn-tactile cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </div>
          </section>

          {/* SCALLOPED DARK CHARCOAL BAND: "WHY CREMELLO?" */}
          <ScallopedWhySection />

          {/* FULL PRODUCT SHOWCASE: "FIND YOUR CRAVING" */}
          <CravingCatalogSection
            products={filteredProducts}
            activeCategory={activeCategory}
            dietaryFilter={dietaryFilter}
            onCategoryChange={setActiveCategory}
            onDietaryChange={setDietaryFilter}
            onViewProduct={(product) => setSelectedProduct(product)}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onOpenSearch={() => setSearchOpen(true)}
          />

          {/* 3D PIXAR ARCADE + VISIT NEELANKARAI MAP + FOOTER */}
          <ShowcaseBottomSections
            onLaunchGame={handleLaunchGameWithOptions}
            onReserveTable={() => setReservationOpen(true)}
            onScrollToSection={scrollToSection}
          />
        </main>
      </div>

      {/* MODALS & DRAWERS */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, qty) => handleAddToCart(product, qty)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <SearchModal
        isOpen={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddToCart={(product) => handleAddToCart(product, 1)}
      />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
