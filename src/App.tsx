/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Header, CREMELLO_SLIDES } from './components/Header';
import { SlideParlourHero } from './components/slides/SlideParlourHero';
import { SlideMenuShop } from './components/slides/SlideMenuShop';
import { SlideStoryVibes } from './components/slides/SlideStoryVibes';
import { SlideArcadeLounge } from './components/slides/SlideArcadeLounge';
import { SlideVisitContact } from './components/slides/SlideVisitContact';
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
  const [activeSlide, setActiveSlide] = useState<number>(0);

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

  // Swipe Tracking Refs
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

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

  const goToSlide = useCallback((idx: number) => {
    setActiveSlide(Math.max(0, Math.min(CREMELLO_SLIDES.length - 1, idx)));
  }, []);

  // Keyboard Left/Right Slide Navigation (when no modal or game is active)
  useEffect(() => {
    if (show3DGame || cartOpen || searchOpen || reservationOpen || selectedProduct) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        setActiveSlide((s) => Math.min(CREMELLO_SLIDES.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [show3DGame, cartOpen, searchOpen, reservationOpen, selectedProduct]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goToSlide(activeSlide + 1);
      else goToSlide(activeSlide - 1);
    }
  };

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
    <div
      data-active-slide={activeSlide}
      className="h-screen w-full overflow-hidden bg-[#FFF3E3] text-[#4B2414] font-sans-body flex flex-col selection:bg-[#D9923B] selection:text-white"
    >
      {/* Top Fixed Bar */}
      <Header
        activeSlide={activeSlide}
        cartCount={totalCartCount}
        onSelectSlide={goToSlide}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
        onPlayGame={() => setShow3DGame(true)}
      />

      {/* 5-SLIDE HORIZONTAL SWIPING DECK */}
      <main
        className="flex-1 overflow-hidden relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="h-full flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
        >
          {/* SLIDE 1: PARLOUR HERO + MOOD WHEEL */}
          <div className="w-full h-full flex-shrink-0 overflow-y-auto">
            <SlideParlourHero
              onGoToMenu={() => goToSlide(1)}
              onPlayGame={() => setShow3DGame(true)}
              onViewProduct={(product) => setSelectedProduct(product)}
              onAddToCart={(product) => handleAddToCart(product, 1)}
            />
          </div>

          {/* SLIDE 2: MENU & BESTSELLERS */}
          <div className="w-full h-full flex-shrink-0 overflow-y-auto">
            <SlideMenuShop
              products={filteredProducts}
              activeCategory={activeCategory}
              dietaryFilter={dietaryFilter}
              onCategoryChange={setActiveCategory}
              onDietaryChange={setDietaryFilter}
              onViewProduct={(product) => setSelectedProduct(product)}
              onAddToCart={(product) => handleAddToCart(product, 1)}
              onOpenSearch={() => setSearchOpen(true)}
            />
          </div>

          {/* SLIDE 3: STORY, PARLOUR VIBES & GALLERY */}
          <div className="w-full h-full flex-shrink-0 overflow-y-auto">
            <SlideStoryVibes
              onReserveClick={() => setReservationOpen(true)}
              onPlayGame={() => setShow3DGame(true)}
            />
          </div>

          {/* SLIDE 4: 3D PIXAR ARCADE LOUNGE */}
          <div className="w-full h-full flex-shrink-0 overflow-y-auto">
            <SlideArcadeLounge onLaunchGame={handleLaunchGameWithOptions} />
          </div>

          {/* SLIDE 5: VISIT NEELANKARAI & CONTACT */}
          <div className="w-full h-full flex-shrink-0 overflow-y-auto">
            <SlideVisitContact onReserveTable={() => setReservationOpen(true)} />
          </div>
        </div>
      </main>

      {/* BOTTOM 5-SLIDE SWIPE NAVIGATOR RAIL */}
      <footer className="shrink-0 bg-[#FFFAF3] border-t border-[#E6D2BC] px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeSlide === 0}
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Previous slide"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold rounded-full bg-[#FDE7CF] text-[#4B2414] hover:bg-[#E6D2BC] disabled:opacity-40 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {/* Interactive Slide Progress Dots / Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
            {CREMELLO_SLIDES.map((slide) => {
              const isActive = activeSlide === slide.id;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(slide.id)}
                  aria-label={`Go to slide ${slide.id + 1}: ${slide.label}`}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#4B2414] text-[#FFF3E3] shadow-xs'
                      : 'bg-[#FFF3E3] text-[#6B5142] hover:bg-[#FDE7CF] border border-[#E6D2BC]'
                  }`}
                >
                  <span className="sm:hidden">{slide.id + 1}</span>
                  <span className="hidden sm:inline">{slide.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={activeSlide === CREMELLO_SLIDES.length - 1}
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Next slide"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold rounded-full bg-[#D9923B] text-white hover:bg-[#C57E28] disabled:opacity-40 cursor-pointer transition-colors"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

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
