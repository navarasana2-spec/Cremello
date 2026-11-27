import React, { useState, useEffect } from 'react';
import { ShoppingBag, ChevronLeft, ChevronRight, Search, Eye } from 'lucide-react';
import { Product, ProductCategory } from '../../types';
import { CATEGORIES } from '../../data/products';
import { formatINR } from '../../utils/cart-calculator';
import { PixelCheckerStamp } from '../RetroDecor';

interface SlideMenuShopProps {
  products: Product[];
  activeCategory: ProductCategory;
  dietaryFilter: 'all' | 'eggless' | 'nut-free';
  onCategoryChange: (category: ProductCategory) => void;
  onDietaryChange: (filter: 'all' | 'eggless' | 'nut-free') => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenSearch: () => void;
  onGoToStory: () => void;
}

const ITEMS_PER_PAGE = 3;
type SizeOption = 'S' | 'M' | 'L';
const SIZE_MULTIPLIER: Record<SizeOption, number> = { S: 1, M: 1.25, L: 1.5 };

const SHORT_CATEGORY_LABELS: Partial<Record<ProductCategory, string>> = {
  'cakes-pastries': 'Cakes',
  cheesecakes: 'Cheesecakes',
  'brownies-cookies': 'Brownies',
  'croissants-danish': 'Croissants',
  'tiramisu-specialty': 'Tiramisu',
  'japanese-icecream': 'Japanese Ice Cream',
  'icecream-sundaes': 'Gelato',
  burgers: 'Burgers',
  'coffee-beverages': 'Coffee',
};

export const SlideMenuShop: React.FC<SlideMenuShopProps> = ({
  products,
  activeCategory,
  dietaryFilter,
  onCategoryChange,
  onDietaryChange,
  onViewProduct,
  onAddToCart,
  onOpenSearch,
  onGoToStory,
}) => {
  const [page, setPage] = useState(0);
  const [spotlightIndex, setSpotlightIndex] = useState(1);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');

  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setPage(0);
    setSpotlightIndex(1);
  }, [activeCategory, dietaryFilter, products.length]);

  const currentItems = products.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);
  const resolvedSpotlight =
    currentItems.length === 1 ? 0 : Math.min(spotlightIndex, currentItems.length - 1);

  return (
    <section
      aria-label="Signature Creations and Menu"
      className="min-h-full flex flex-col justify-center py-4 sm:py-5 bg-[#4B2414] text-[#FFF6E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-4">
        {/* Top Row: Signature Title Left + Checkerboard & Copy Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFF6E5]/85">
              Signature Creations
            </p>
            <h2 className="font-retro text-4xl sm:text-5xl uppercase text-[#F6E27F] mt-1 [text-wrap:balance]">
              A Little Different.
              <br />
              Deliciously So.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <PixelCheckerStamp colorClass="bg-[#D2D0F8]" className="hidden sm:grid shrink-0" />
            <p className="text-xs sm:text-sm text-[#FFF6E5]/85 leading-relaxed max-w-xs">
              Honest ingredients, daily small-batch churns, and pure Normandy butter. Tap any pedestal to customize size &amp; add to bag.
            </p>
          </div>
        </div>

        {/* Category & Dietary Interactive Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full lg:max-w-[70%]">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap cursor-pointer border-2 transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#F6E27F] text-[#4B2414] border-[#4B2414]'
                  : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
              }`}
            >
              All ({products.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap cursor-pointer border-2 transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#F6E27F] text-[#4B2414] border-[#4B2414]'
                    : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
                }`}
              >
                {SHORT_CATEGORY_LABELS[cat.id] ?? cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-full bg-[#37180B] border border-[#6B3B24] text-[#FFF6E5] hover:border-[#F6E27F] cursor-pointer whitespace-nowrap"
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

        {/* Pedestal Showcase Cards matching Screenshot 2 */}
        {products.length === 0 ? (
          <div className="text-center py-10 bg-[#37180B] rounded-3xl border-2 border-[#F6E27F] p-6">
            <p className="font-retro text-2xl uppercase text-[#F6E27F]">
              No delicacies match this filter
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onDietaryChange('all');
              }}
              className="mt-3 px-6 py-2 text-xs font-extrabold uppercase text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
            >
              Show All Treats
            </button>
          </div>
        ) : (
          <div className="space-y-3 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
              {currentItems.map((product, idx) => {
                const isSpotlight = idx === resolvedSpotlight;
                const priceTagBg = idx % 2 === 0 ? 'bg-[#D2D0F8]' : 'bg-[#F48FB1]';
                const adjustedPrice = isSpotlight
                  ? Math.round(product.price * SIZE_MULTIPLIER[selectedSize])
                  : product.price;

                return (
                  <div
                    key={product.id}
                    onClick={() => setSpotlightIndex(idx)}
                    className={`relative rounded-3xl px-5 pb-5 pt-24 transition-all cursor-pointer border-2 ${
                      isSpotlight
                        ? 'bg-[#F6E27F] border-[#37180B] text-[#4B2414] md:-mt-4 shadow-2xl'
                        : 'bg-[#FFFDF8] border-[#37180B] text-[#4B2414] hover:border-[#F6E27F]'
                    }`}
                  >
                    {/* Floating Overlapping Product Image */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProduct(product);
                      }}
                      className={`absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-[#4B2414] bg-[#FDE7CF] shadow-lg ${
                        isSpotlight
                          ? '-top-8 w-44 h-28 sm:w-48 sm:h-30'
                          : '-top-6 w-36 h-24 sm:w-40 sm:h-26'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Floating Lavender / Pink Price Pill */}
                    <div className="flex justify-center -mt-3 mb-2 relative z-10">
                      <div
                        className={`${priceTagBg} text-[#4B2414] border-2 border-[#4B2414] rounded-xl px-3.5 py-1 text-center retro-badge-shadow`}
                      >
                        <span className="block text-[9px] font-extrabold uppercase tracking-wider leading-none">
                          Starting At
                        </span>
                        <span className="font-retro text-lg leading-tight tabular-nums">
                          {formatINR(adjustedPrice)}
                        </span>
                      </div>
                    </div>

                    <div className="text-center space-y-1.5">
                      <h3 className="font-retro text-xl sm:text-2xl uppercase text-[#4B2414] line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#5C4033] line-clamp-1">
                        {product.tastingNotes.slice(0, 3).join(' · ')}
                      </p>
                    </div>

                    {/* Active Spotlight Controls: Size Selector (S / M / L) & Richness Meter */}
                    {isSpotlight && (
                      <div className="mt-3 pt-2.5 border-t border-[#4B2414]/20 space-y-2.5">
                        <div className="flex items-center justify-center gap-2">
                          {(['S', 'M', 'L'] as SizeOption[]).map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSize(sz);
                              }}
                              className={`w-8 h-8 rounded-lg font-extrabold text-xs border-2 cursor-pointer transition-colors ${
                                selectedSize === sz
                                  ? 'bg-[#4B2414] text-[#F6E27F] border-[#4B2414]'
                                  : 'bg-[#FFFDF8] text-[#4B2414] border-[#4B2414]/40 hover:border-[#4B2414]'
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
                                  bar <= 4 ? 'bg-[#4B2414]' : 'bg-transparent'
                                }`}
                              />
                            ))}
                          </div>
                          <span>Rich</span>
                        </div>
                      </div>
                    )}

                    {/* Card Action Buttons */}
                    <div className="mt-3 flex items-center justify-center gap-2">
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
                          onAddToCart(product);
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
                  </div>
                );
              })}
            </div>

            {/* Bottom Circular Prev / Next Pagination Controls + Direct Slide Action */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-1">
              <div className="hidden sm:block w-32" aria-hidden="true" />
              {totalPages > 1 ? (
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    disabled={page === 0}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    aria-label="Previous treats"
                    className="w-10 h-10 rounded-full bg-[#FFFDF8] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center retro-btn-shadow disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-bold text-[#F6E27F] tabular-nums">
                    {page + 1} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    aria-label="More treats"
                    className="w-10 h-10 rounded-full bg-[#F6E27F] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center retro-btn-shadow disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={onGoToStory}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-full bg-[#37180B] border-2 border-[#F6E27F] text-[#F6E27F] hover:bg-[#F6E27F] hover:text-[#4B2414] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Story &amp; Vibes</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
