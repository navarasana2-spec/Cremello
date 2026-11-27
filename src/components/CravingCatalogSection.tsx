import React, { useState } from 'react';
import { Search, ArrowRight, Plus, UtensilsCrossed } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { CATEGORIES } from '../data/products';
import { formatINR } from '../utils/cart-calculator';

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
  const [showAll, setShowAll] = useState(false);

  const visibleProducts = showAll || activeCategory !== 'all' ? products : products.slice(0, 8);

  return (
    <section
      id="cravings"
      aria-label="Find Your Craving Menu"
      className="px-5 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-12 bg-[#FFFDF9]"
    >
      {/* Top Heading + Search & Dietary Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-groovy text-3xl sm:text-5xl uppercase text-[#EA7612]">
            Find Your Craving
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E55] mt-1.5">
            Croissants, cakes, cheesecakes, tiramisu, Japanese soft-serve, gelato, brioche burgers &amp; more.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full border border-[#1C1A19]/15 bg-[#FFF6E5] text-[#1C1A19] hover:border-[#EA7612] cursor-pointer whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5 text-[#EA7612]" />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={() => onDietaryChange(dietaryFilter === 'eggless' ? 'all' : 'eggless')}
            className={`px-3.5 py-2 text-xs font-bold rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
              dietaryFilter === 'eggless'
                ? 'bg-[#7A8B4A] text-white border-[#7A8B4A]'
                : 'bg-white text-[#1C1A19] border-[#1C1A19]/15 hover:border-[#1C1A19]'
            }`}
          >
            Eggless
          </button>
          <button
            type="button"
            onClick={() => onDietaryChange(dietaryFilter === 'nut-free' ? 'all' : 'nut-free')}
            className={`px-3.5 py-2 text-xs font-bold rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
              dietaryFilter === 'nut-free'
                ? 'bg-[#EA7612] text-white border-[#EA7612]'
                : 'bg-white text-[#1C1A19] border-[#1C1A19]/15 hover:border-[#1C1A19]'
            }`}
          >
            Nut-Free
          </button>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label="Menu Categories"
        className="mt-6 flex items-center sm:flex-wrap gap-1.5 overflow-x-auto pb-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => onCategoryChange('all')}
          className={`px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#1C1A19] text-white'
              : 'bg-[#FFF6E5] text-[#4B2414] hover:bg-[#EA7612]/15'
          }`}
        >
          All
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#1C1A19] text-white'
                : 'bg-[#FFF6E5] text-[#4B2414] hover:bg-[#EA7612]/15'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Showcase Grid matching Reference Typography & Card Structure */}
      {products.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-[#FFF6E5] p-10 text-center space-y-3">
          <UtensilsCrossed className="w-8 h-8 text-[#EA7612] mx-auto" />
          <p className="font-groovy text-2xl uppercase text-[#1C1A19]">
            No delicacies match this filter
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onDietaryChange('all');
            }}
            className="px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider bg-[#1C1A19] text-white rounded-full cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
          {visibleProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              {/* Tall Glossy Product Image */}
              <button
                type="button"
                onClick={() => onViewProduct(product)}
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF6E5] cursor-pointer text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#EA7612]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* Title + Tabular Price Row */}
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onViewProduct(product)}
                  className="font-groovy text-[14px] uppercase tracking-wide text-[#1C1A19] hover:text-[#EA7612] truncate text-left cursor-pointer"
                >
                  {product.name}
                </button>
                <span className="font-extrabold text-sm text-[#1C1A19] tabular-nums shrink-0">
                  {formatINR(product.price)}
                </span>
              </div>

              {/* Clean 2-Line Description */}
              <p className="mt-1 text-xs text-[#6B5E55] leading-relaxed line-clamp-2 flex-1">
                {product.description}
              </p>

              {/* Inline Functional Actions (Zero Pill Clutter) */}
              <div className="mt-2.5 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="inline-flex items-center gap-1 text-[#EA7612] hover:text-[#1C1A19] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>
                <span className="text-[#1C1A19]/25" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onViewProduct(product)}
                  className="text-[#6B5E55] hover:text-[#1C1A19] transition-colors cursor-pointer"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Bottom Expand / Action Link matching Reference Bottom Caption */}
      {products.length > 0 && (
        <div className="mt-9 pt-4 border-t border-[#1C1A19]/10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'all') {
                onCategoryChange('all');
                setShowAll(true);
              } else {
                setShowAll((v) => !v);
              }
            }}
            className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#1C1A19] hover:text-[#EA7612] transition-colors cursor-pointer"
          >
            <span>
              {showAll || activeCategory !== 'all'
                ? 'Showing Full Menu — Show Highlights Only'
                : `Find Your Favorite & View All ${products.length} Creations`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="text-[11px] font-bold uppercase tracking-wider text-[#6B5E55] hover:text-[#1C1A19] cursor-pointer"
          >
            Filter by Flavor Note
          </button>
        </div>
      )}
    </section>
  );
};
