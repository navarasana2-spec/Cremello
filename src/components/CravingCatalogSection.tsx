import React, { useState, useEffect } from 'react';
import { ShoppingBag, ChevronLeft, ChevronRight, Search, Eye, UtensilsCrossed } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { CATEGORIES } from '../data/products';
import { formatINR } from '../utils/cart-calculator';
import { PixelCheckerStamp } from './RetroDecor';

interface CravingCatalogSectionProps {
  products: Product[];
  activeCategory: ProductCategory;
  dietaryFilter: 'all' | 'eggless' | 'nut-free';
  onCategoryChange: (category: ProductCategory) => void;
  onDietaryChange: (filter: 'all' | 'eggless' | 'nut-free') => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenSearch: () => void;
}

const ITEMS_PER_PAGE = 4;
type SizeOption = 'S' | 'M' | 'L';
const SIZE_MULTIPLIER: Record<SizeOption, number> = { S: 1, M: 1.25, L: 1.5 };

export const CravingCatalogSection: React.FC<CravingCatalogSectionProps> = ({
  products,
  activeCategory,
  dietaryFilter,
  onCategoryChange,
  onDietaryChange,
  onViewProduct,
  onAddToCart,
  onOpenSearch,
}) => {
  const [page, setPage] = useState(0);
  const [spotlightIndex, setSpotlightIndex] = useState(1);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');

  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setPage(0);
    setSpotlightIndex(products.length > 1 ? 1 : 0);
  }, [activeCategory, dietaryFilter, products.length]);

  const currentItems = products.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);
  const resolvedSpotlight =
    currentItems.length <= 1 ? 0 : Math.min(spotlightIndex, currentItems.length - 1);

  const handleAddPedestalProduct = (product: Product, isSpotlight: boolean) => {
    if (!isSpotlight || selectedSize === 'S') {
      onAddToCart(product);
      return;
    }
    const adjustedPrice = Math.round(product.price * SIZE_MULTIPLIER[selectedSize]);
    onAddToCart({
      ...product,
      id: `${product.id}-${selectedSize}`,
      name: `${product.name} (${selectedSize})`,
      price: adjustedPrice,
    });
  };

  return (
    <section
      id="cravings"
      aria-label="Choose Your Dishes"
      className="bg-[#4B2414] text-[#FFF6E5] py-12 sm:py-16 border-b-2 border-[#37180B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Editorial Row matching Reference Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFF6E5]/85">
              Signature Creations · Sweet &amp; Savory
            </p>
            <h2 className="font-retro text-4xl sm:text-5xl lg:text-[3.6rem] uppercase text-[#F6E27F] mt-1.5 [text-wrap:balance]">
              A Little Different.
              <br />
              Deliciously So.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <PixelCheckerStamp colorClass="bg-[#D2D0F8]" className="hidden sm:grid shrink-0" />
            <p className="text-xs sm:text-sm text-[#FFF6E5]/85 leading-relaxed max-w-sm">
              We believe good food &amp; gelato never need shortcuts—72-hour French croissants, Japanese soft-serve, smashed brioche burgers, tiramisu &amp; cheesecakes crafted fresh daily.
            </p>
          </div>
        </div>

        {/* Interactive Category & Dietary Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label="Dish Categories"
            className="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto pb-1 max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0 border-2 transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#F6E27F] text-[#4B2414] border-[#37180B]'
                  : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
              }`}
            >
              All ({products.length})
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0 border-2 transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#F6E27F] text-[#4B2414] border-[#37180B]'
                    : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full bg-[#37180B] border border-[#6B3B24] text-[#FFF6E5] hover:border-[#F6E27F] cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[#F6E27F]" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={() => onDietaryChange(dietaryFilter === 'eggless' ? 'all' : 'eggless')}
              className={`px-3 py-1.5 text-xs font-bold rounded-full border cursor-pointer whitespace-nowrap ${
                dietaryFilter === 'eggless'
                  ? 'bg-[#7A8B4A] text-white border-[#FFF6E5]'
                  : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24]'
              }`}
            >
              Eggless
            </button>
            <button
              type="button"
              onClick={() => onDietaryChange(dietaryFilter === 'nut-free' ? 'all' : 'nut-free')}
              className={`px-3 py-1.5 text-xs font-bold rounded-full border cursor-pointer whitespace-nowrap ${
                dietaryFilter === 'nut-free'
                  ? 'bg-[#F48FB1] text-[#4B2414] border-[#4B2414]'
                  : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24]'
              }`}
            >
              Nut-Free
            </button>
          </div>
        </div>

        {/* 4-COLUMN SIGNATURE PEDESTAL DISH CHOOSER matching Reference Screenshot */}
        {products.length === 0 ? (
          <div className="text-center py-12 bg-[#37180B] rounded-3xl border-2 border-[#F6E27F] p-6 space-y-3">
            <UtensilsCrossed className="w-8 h-8 text-[#F6E27F] mx-auto" />
            <p className="font-retro text-2xl uppercase text-[#F6E27F]">
              No dishes match this filter
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onDietaryChange('all');
              }}
              className="px-6 py-2.5 text-xs font-extrabold uppercase text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="pt-16 sm:pt-20 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 items-end">
              {currentItems.map((product, idx) => {
                const isSpotlight = idx === resolvedSpotlight;
                const priceBadgeBg = isSpotlight
                  ? 'bg-[#F48FB1]'
                  : idx % 2 === 0
                  ? 'bg-[#D2D0F8]'
                  : 'bg-[#F48FB1]';

                const adjustedPrice = isSpotlight
                  ? Math.round(product.price * SIZE_MULTIPLIER[selectedSize])
                  : product.price;

                const richnessLevel = product.isChefSpecial ? 5 : 4;

                return (
                  <article
                    key={product.id}
                    onClick={() => setSpotlightIndex(idx)}
                    className={`relative rounded-[26px] px-4 sm:px-5 pb-5 transition-all duration-200 cursor-pointer border-2 ${
                      isSpotlight
                        ? 'bg-[#F6E27F] border-[#37180B] text-[#4B2414] pt-28 lg:-mt-6 shadow-2xl'
                        : 'bg-[#FFFDF8] border-[#37180B] text-[#4B2414] pt-24 hover:border-[#F6E27F]'
                    }`}
                  >
                    {/* Floating Overlapping Dish Image popping above top edge */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProduct(product);
                      }}
                      className={`absolute left-1/2 -translate-x-1/2 rounded-2xl overflow-hidden border-2 border-[#4B2414] bg-[#FDE7CF] shadow-xl ${
                        isSpotlight
                          ? '-top-11 w-40 h-32 sm:w-44 sm:h-34'
                          : '-top-9 w-34 h-28 sm:w-36 sm:h-28'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Floating Pink / Lavender "STARTING AT" Price Badge */}
                    <div className="flex justify-center -mt-3 mb-2.5 relative z-10">
                      <div
                        className={`${priceBadgeBg} text-[#4B2414] border-2 border-[#4B2414] rounded-xl px-4 py-1 text-center retro-badge-shadow`}
                      >
                        <span className="block text-[9px] font-extrabold uppercase tracking-wider leading-none">
                          Starting At
                        </span>
                        <span className="font-retro text-xl leading-tight tabular-nums">
                          {formatINR(adjustedPrice)}
                        </span>
                      </div>
                    </div>

                    {/* Dish Title & Tasting Notes */}
                    <div className="text-center space-y-1">
                      <h3 className="font-retro text-xl sm:text-2xl uppercase text-[#4B2414] leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#5C4033] line-clamp-1">
                        {product.tastingNotes.slice(0, 2).join(' · ')}
                      </p>
                    </div>

                    {/* Spotlight Interactive Controls: S / M / L Size + Richness Meter */}
                    {isSpotlight && (
                      <div className="mt-3.5 pt-3 border-t border-[#4B2414]/20 space-y-3">
                        <div className="flex items-center justify-center gap-2">
                          {(['S', 'M', 'L'] as SizeOption[]).map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSize(sz);
                              }}
                              aria-label={`Select size ${sz}`}
                              className={`w-9 h-9 rounded-lg font-extrabold text-xs border-2 cursor-pointer transition-colors ${
                                selectedSize === sz
                                  ? 'bg-[#4B2414] text-[#F6E27F] border-[#4B2414]'
                                  : 'bg-[#FFFDF8] text-[#4B2414] border-[#4B2414]/35 hover:border-[#4B2414]'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-[#4B2414]">
                          <span>Light</span>
                          <div className="flex items-center gap-1" aria-hidden="true">
                            {[1, 2, 3, 4, 5].map((bar) => (
                              <span
                                key={bar}
                                className={`w-2.5 h-2.5 border border-[#4B2414] ${
                                  bar <= richnessLevel ? 'bg-[#4B2414]' : 'bg-transparent'
                                }`}
                              />
                            ))}
                          </div>
                          <span>Rich</span>
                        </div>
                      </div>
                    )}

                    {/* Card Bottom Actions */}
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewProduct(product);
                        }}
                        aria-label={`View details for ${product.name}`}
                        className="p-2 rounded-full bg-[#FFF6E5] border-2 border-[#4B2414] text-[#4B2414] hover:bg-[#D2D0F8] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddPedestalProduct(product, isSpotlight);
                        }}
                        className={`inline-flex items-center gap-1.5 px-5 py-2 text-[11px] font-extrabold uppercase tracking-wider border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer ${
                          isSpotlight
                            ? 'bg-[#FFFDF8] text-[#4B2414]'
                            : 'bg-[#F6E27F] text-[#4B2414]'
                        }`}
                      >
                        <span>Add to Bag</span>
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Circular Prev / Next Pedestal Pager matching Reference Screenshot */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="hidden sm:block w-36" aria-hidden="true" />

              <div className="flex items-center justify-center gap-4 mx-auto sm:mx-0">
                <button
                  type="button"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  aria-label="Previous dishes"
                  className="w-10 h-10 rounded-full bg-[#FFFDF8] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center retro-btn-shadow disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-extrabold text-[#F6E27F] tabular-nums">
                  {page + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  aria-label="Next dishes"
                  className="w-10 h-10 rounded-full bg-[#F6E27F] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center retro-btn-shadow disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                className="text-xs font-extrabold uppercase tracking-wider text-[#F6E27F] hover:text-white underline cursor-pointer mx-auto sm:mx-0"
              >
                Browse All {products.length} Dishes
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
