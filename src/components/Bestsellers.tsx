import React from 'react';
import { ShoppingBag, Eye, Star, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { CATEGORIES } from '../data/products';
import { formatINR } from '../utils/cart-calculator';

interface BestsellersProps {
  products: Product[];
  activeCategory: ProductCategory;
  dietaryFilter: 'all' | 'eggless' | 'nut-free';
  onCategoryChange: (category: ProductCategory) => void;
  onDietaryChange: (filter: 'all' | 'eggless' | 'nut-free') => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Bestsellers: React.FC<BestsellersProps> = ({
  products,
  activeCategory,
  dietaryFilter,
  onCategoryChange,
  onDietaryChange,
  onViewProduct,
  onAddToCart,
}) => {
  return (
    <section id="bestsellers" className="py-20 lg:py-28 bg-[#FFF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9923B]" />
            <span>Patron Favorites</span>
            <span aria-hidden="true" className="text-[#D9923B]">·</span>
            <span>Handcrafted Daily</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
            Our Celebrated <span className="italic font-normal text-[#D9923B]">Bestsellers.</span>
          </h2>
          <p className="mt-3 text-base text-[#5C4033]">
            The artisanal creations our patrons return for again and again. Indulgent, balanced, and prepared with pure passion.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E6D2BC]">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-2 sm:pb-0 scrollbar-none w-full sm:w-auto">
            <button
              onClick={() => onCategoryChange('all')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#4B2414] text-white shadow-xs'
                  : 'bg-[#FFFAF3] text-[#5C4033] hover:text-[#4B2414] border border-[#E6D2BC]'
              }`}
            >
              All Delicacies
            </button>

            {CATEGORIES.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#4B2414] text-white shadow-xs'
                    : 'bg-[#FFFAF3] text-[#5C4033] hover:text-[#4B2414] border border-[#E6D2BC]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Dietary Filter Buttons */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <span className="text-xs text-[#5C4033] font-bold mr-1">Filter:</span>
            <button
              onClick={() => onDietaryChange('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                dietaryFilter === 'all'
                  ? 'bg-[#4B2414] text-white font-bold'
                  : 'text-[#5C4033] hover:text-[#4B2414]'
              }`}
            >
              All
            </button>
            <button
              onClick={() => onDietaryChange('eggless')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                dietaryFilter === 'eggless'
                  ? 'bg-[#7A8B4A] text-white font-bold shadow-xs'
                  : 'bg-[#EFF4E7] text-[#7A8B4A] hover:bg-[#7A8B4A] hover:text-white border border-[#7A8B4A]/30'
              }`}
            >
              100% Eggless
            </button>
            <button
              onClick={() => onDietaryChange('nut-free')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                dietaryFilter === 'nut-free'
                  ? 'bg-[#E78DA6] text-white font-bold shadow-xs'
                  : 'bg-[#FDEEF2] text-[#B85775] hover:bg-[#E78DA6] hover:text-white border border-[#E78DA6]/30'
              }`}
            >
              Nut-Free
            </button>
          </div>

        </div>

        {/* Product Cards Grid */}
        {products.length === 0 ? (
          <div className="text-center py-16 bg-[#FFFAF3] rounded-3xl border border-[#E6D2BC] p-8">
            <p className="font-chunky text-xl text-[#4B2414]">No delicacies found matching your selection.</p>
            <p className="text-sm text-[#6B5142] mt-1">Try resetting the dietary filters or browsing all categories.</p>
            <button
              onClick={() => {
                onCategoryChange('all');
                onDietaryChange('all');
              }}
              className="mt-4 px-6 py-2.5 text-xs font-bold text-white bg-[#D9923B] rounded-full shadow-xs cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-[#FFFAF3] rounded-3xl overflow-hidden border border-[#E6D2BC] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:border-[#D9923B]/60"
              >
                {/* Product Image Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FDE7CF] cursor-pointer" onClick={() => onViewProduct(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* Top Tags */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    {product.isChefSpecial ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#E78DA6] text-white px-3 py-1 rounded-full shadow-xs">
                        Chef's Special
                      </span>
                    ) : product.isBestseller ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D9923B] text-white px-3 py-1 rounded-full shadow-xs">
                        Patron Bestseller
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFF3E3]/95 text-[#4B2414] px-2.5 py-1 rounded-full shadow-xs">
                        Atelier Fresh
                      </span>
                    )}

                    {product.dietary.isEggless && (
                      <span className="text-[10px] font-bold bg-[#EFF4E7] text-[#7A8B4A] px-2.5 py-0.5 rounded-sm border border-[#7A8B4A]/40" title="100% Eggless Recipe">
                        Eggless
                      </span>
                    )}
                  </div>

                  {/* Hover Quick View Trigger */}
                  <div className="absolute inset-0 bg-[#4B2414]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#4B2414] text-xs font-bold rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                      <Eye className="w-3.5 h-3.5 text-[#D9923B]" />
                      <span>View Delicacy</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Metadata */}
                    <div className="flex items-center gap-2 text-xs text-[#6B5142]">
                      <span className="uppercase tracking-wider font-bold text-[#D9923B]">
                        {product.category.replace('-', ' ')}
                      </span>
                      {product.weight && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-semibold">{product.weight}</span>
                        </>
                      )}
                    </div>

                    {/* Product Title */}
                    <h3
                      onClick={() => onViewProduct(product)}
                      className="font-chunky text-xl font-bold text-[#4B2414] group-hover:text-[#D9923B] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-[#5C4033] leading-relaxed line-clamp-2">
                      {product.description}
                    </p>

                    {/* Tasting notes highlights */}
                    <div className="pt-2 flex flex-wrap gap-1 text-[11px]">
                      {product.tastingNotes.slice(0, 2).map((note, nIdx) => (
                        <span key={nIdx} className="bg-[#FFF3E3] text-[#4B2414] px-2.5 py-0.5 rounded-md border border-[#E6D2BC] font-medium">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Strip: Price in INR + Action Buttons */}
                  <div className="pt-4 border-t border-[#E6D2BC] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase text-[#6B5142] block font-bold">Price</span>
                      <span className="font-chunky text-xl font-bold text-[#4B2414] tabular-nums">
                        {formatINR(product.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onViewProduct(product)}
                        className="px-3.5 py-2 text-xs font-bold text-[#4B2414] hover:bg-[#FDE7CF] border border-[#E6D2BC] rounded-full transition-colors cursor-pointer"
                        aria-label={`View details for ${product.name}`}
                      >
                        Details
                      </button>

                      <button
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-xs transition-all active:scale-95 cursor-pointer amber-glow-sm"
                        aria-label={`Add ${product.name} to shopping bag`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#FFF3E3]" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

