/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, Gamepad2, ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { CravingCatalogSection } from './components/CravingCatalogSection';
import { ShowcaseBottomSections } from './components/ShowcaseBottomSections';
import { RetroMarquee, PixelCheckerStamp } from './components/RetroDecor';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { ReservationModal } from './components/ReservationModal';
import { CremelloGame3D } from './components/CremelloGame3D';
import { PRODUCTS } from './data/products';
import { CartItem, Product, ProductCategory } from './types';
import { filterProducts } from './utils/cart-calculator';
import { ChefVariant, GameMode } from './game/gelatoGameLogic';
import { CREMELLO_MEDIA } from './assets/media';

const CART_STORAGE_KEY = 'cremello_cart_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'eggless' | 'nut-free'>('all');

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        return parsed.map((item) => {
          const baseId = item.product.id.replace(/-(S|M|L)$/, '');
          const canonical = PRODUCTS.find((p) => p.id === baseId);
          return canonical ? { ...item, product: { ...item.product, image: canonical.image } } : item;
        });
      }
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
    <div id="top" className="min-h-screen w-full bg-[#FFF6E5] text-[#4B2414] font-sans-body overflow-x-hidden">
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
        onScrollToSection={scrollToSection}
        onPlayGame={() => setShow3DGame(true)}
      />

      <main>
        {/* COHESIVE WARM CREAM EDITORIAL HERO */}
        <section aria-label="Cremello Parlour Hero" className="relative bg-[#FFF6E5] pt-6 sm:pt-10 pb-8 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Bold Condensed Display & Direct Actions */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D9923B]">
                    Neelankarai Gelateria · Kitchen &amp; Pastry Atelier
                  </p>
                  <PixelCheckerStamp colorClass="bg-[#F6E27F]" className="hidden sm:grid shrink-0" />
                </div>

                <h1 className="font-retro text-5xl sm:text-6xl lg:text-[4.4rem] uppercase text-[#4B2414] [text-wrap:balance]">
                  Good Gelato.
                  <br />
                  Sweet &amp; Savory.
                </h1>

                <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed max-w-lg">
                  Warm French Normandy croissants, Hokkaido soft-serve, Italian pozzetti gelato, signature cheesecakes, tiramisu &amp; seared brioche burgers—crafted fresh every morning in Chennai.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('cravings')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Explore Dishes</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('visit-cremello')}
                    className="inline-flex items-center gap-1.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] border-b-2 border-[#4B2414] hover:text-[#D9923B] hover:border-[#D9923B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Visit Flagship</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShow3DGame(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#D2D0F8] border-2 border-[#4B2414] rounded-full retro-badge-shadow hover:bg-[#F48FB1] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    <span>Play 3D</span>
                  </button>
                </div>

                {/* Crisp Editorial Figures */}
                <div className="grid grid-cols-3 gap-5 pt-4 border-t border-[#4B2414]/15 max-w-md">
                  <div>
                    <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">22+</p>
                    <p className="text-xs font-semibold text-[#5C4033] mt-0.5">Gelato Flavours</p>
                  </div>
                  <div>
                    <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">9</p>
                    <p className="text-xs font-semibold text-[#5C4033] mt-0.5">House Kitchens</p>
                  </div>
                  <div>
                    <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">12K+</p>
                    <p className="text-xs font-semibold text-[#5C4033] mt-0.5">Happy Guests</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Studio Showcase Frame featuring Croissants, Burgers & Gelato */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[300px] sm:h-[380px] lg:h-[460px]">
                <div className="col-span-7 h-full rounded-3xl overflow-hidden border-2 border-[#4B2414] shadow-xl bg-[#FFFDF8]">
                  <img
                    src={CREMELLO_MEDIA.regeneratedHeroGelato}
                    alt="Cremello Artisan Gelato Creation"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="col-span-5 h-full flex flex-col gap-3.5 min-h-0">
                  <div className="flex-1 min-h-0 rounded-3xl overflow-hidden border-2 border-[#4B2414] shadow-lg bg-[#FFFDF8]">
                    <img
                      src={CREMELLO_MEDIA.productJapaneseIcecream}
                      alt="Japanese Hokkaido Uji Matcha Soft-Serve Cone"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-h-0 rounded-3xl overflow-hidden border-2 border-[#4B2414] shadow-lg bg-[#FFFDF8]">
                    <img
                      src={CREMELLO_MEDIA.productGourmetBurger}
                      alt="Artisan Truffle Smash Brioche Burger"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tilted Bubblegum Pink Ticker Strip bridging cleanly into Deep Cocoa Pedestal Dish Chooser */}
          <div className="mt-8 sm:mt-10">
            <RetroMarquee
              items={[
                'CROISSANTS',
                'JAPANESE ICE CREAM',
                'GELATO',
                'BURGERS',
                'TIRAMISU',
                'CHEESECAKE',
                'CAKES',
              ]}
              bgClass="bg-[#F48FB1]"
              textClass="text-[#4B2414]"
              tilted={true}
            />
          </div>
        </section>

        {/* SECTION 2: SIGNATURE 4-PEDESTAL DISH CHOOSER ON DEEP COCOA */}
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

        {/* SECTION 3 & 4: WHY CREMELLO, 3D PIXAR ARCADE & VISIT NEELANKARAI MAP + EXACT LOGO FOOTER */}
        <ShowcaseBottomSections
          onLaunchGame={handleLaunchGameWithOptions}
          onReserveTable={() => setReservationOpen(true)}
          onScrollToSection={scrollToSection}
        />
      </main>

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
