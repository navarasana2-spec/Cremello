import React, { useState, useEffect } from 'react';
import { ShoppingBag, Eye, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Product, ProductCategory } from '../../types';
import { CATEGORIES } from '../../data/products';
import { formatINR } from '../../utils/cart-calculator';

interface SlideMenuShopProps {
  products: Product[];
  activeCategory: ProductCategory;
  dietaryFilter: 'all' | 'eggless' | 'nut-free';
  onCategoryChange: (category: ProductCategory) => void;
  onDietaryChange: (filter: 'all' | 'eggless' | 'nut-free') => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenSearch: () => void;
}

const ITEMS_PER_PAGE = 3;

export const SlideMenuShop: React.FC<SlideMenuShopProps> = ({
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
  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setPage(0);
  }, [activeCategory, dietaryFilter, products.length]);

  const currentItems = products.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  return (
    <section
      aria-label="Signature Collection and Bestsellers"
      className="min-h-full flex flex-col justify-center py-5 sm:py-6 bg-[#FFF3E3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-5">
        {/* Compact Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4B2414]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9923B]" />
              <span>8 Culinary Houses · Handcrafted Daily</span>
            </div>
            <h2 className="font-chunky text-2xl sm:text-4xl font-bold text-[#4B2414] mt-1">
              Menu &amp; <span className="italic font-normal text-[#D9923B]">Bestsellers.</span>
            </h2>
          </div>

          {/* Dietary Filters + Search */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#4B2414] bg-[#FFFAF3] border border-[#E6D2BC] hover:border-[#D9923B] rounded-full cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#D9923B]" />
              <span>Search All</span>
            </button>

            <button
              type="button"
              onClick={() => onDietaryChange('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer ${
                dietaryFilter === 'all'
                  ? 'bg-[#4B2414] text-white'
                  : 'bg-[#FFFAF3] text-[#5C4033] border border-[#E6D2BC]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => onDietaryChange('eggless')}
              className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer ${
                dietaryFilter === 'eggless'
                  ? 'bg-[#7A8B4A] text-white'
                  : 'bg-[#EFF4E7] text-[#7A8B4A] border border-[#7A8B4A]/30'
              }`}
            >
              100% Eggless
            </button>
            <button
              type="button"
              onClick={() => onDietaryChange('nut-free')}
              className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer ${
                dietaryFilter === 'nut-free'
                  ? 'bg-[#E78DA6] text-white'
                  : 'bg-[#FDEEF2] text-[#B85775] border border-[#E78DA6]/30'
              }`}
            >
              Nut-Free
            </button>
          </div>
        </div>

        {/* 8 Collection Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 text-xs font-bold rounded-full whitespace-nowrap cursor-pointer transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#D9923B] text-white shadow-xs'
                : 'bg-[#FFFAF3] text-[#4B2414] border border-[#E6D2BC] hover:bg-[#FDE7CF]'
            }`}
          >
            All Houses ({products.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`px-4 py-2 text-xs font-bold rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#D9923B] text-white shadow-xs'
                  : 'bg-[#FFFAF3] text-[#4B2414] border border-[#E6D2BC] hover:bg-[#FDE7CF]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Paginated Product Cards Deck (3 per view — zero endless scrolling!) */}
        {products.length === 0 ? (
          <div className="text-center py-12 bg-[#FFFAF3] rounded-3xl border border-[#E6D2BC] p-6">
            <p className="font-chunky text-xl text-[#4B2414]">No delicacies match this filter.</p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onDietaryChange('all');
              }}
              className="mt-3 px-5 py-2 text-xs font-bold text-white bg-[#D9923B] rounded-full cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {currentItems.map((product) => (
                <div
                  key={product.id}
                  className="group bg-[#FFFAF3] rounded-3xl overflow-hidden border border-[#E6D2BC] shadow-xs hover:shadow-lg transition-all flex flex-col justify-between hover:border-[#D9923B]"
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden bg-[#FDE7CF] cursor-pointer"
                    onClick={() => onViewProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#4B2414]/90 text-[#FFF3E3] px-2.5 py-1 rounded-full">
                        {product.isChefSpecial ? 'Chef Special' : product.isBestseller ? 'Bestseller' : 'Atelier Fresh'}
                      </span>
                      {product.dietary.isEggless && (
                        <span className="text-[10px] font-bold bg-[#EFF4E7] text-[#7A8B4A] px-2 py-0.5 rounded-full border border-[#7A8B4A]/30">
                          Eggless
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3
                        onClick={() => onViewProduct(product)}
                        className="font-chunky text-lg font-bold text-[#4B2414] hover:text-[#D9923B] cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#5C4033] mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E6D2BC] flex items-center justify-between gap-2">
                      <span className="font-chunky text-lg font-bold text-[#4B2414] tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewProduct(product)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#4B2414] bg-[#FDE7CF] hover:bg-[#E6D2BC] rounded-full cursor-pointer"
                          aria-label={`View details for ${product.name}`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full cursor-pointer"
                          aria-label={`Add ${product.name} to shopping bag`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Horizontal Menu Deck Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold text-[#6B5142] tabular-nums">
                  Showing {page * ITEMS_PER_PAGE + 1}–{Math.min((page + 1) * ITEMS_PER_PAGE, products.length)} of {products.length} delicacies
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page === 0}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold rounded-full bg-[#FFFAF3] border border-[#E6D2BC] text-[#4B2414] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold rounded-full bg-[#4B2414] text-[#FFF3E3] disabled:opacity-40 cursor-pointer"
                  >
                    <span>More Treats</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
