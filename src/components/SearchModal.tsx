import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { filterProducts, formatINR } from '../utils/cart-calculator';

interface SearchModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  products,
  onClose,
  onSelectProduct,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const results = filterProducts(products, 'all', query);
  const quickTags = ['Gelato', 'Pistachio', 'Cheesecake', 'Tiramisu', 'Croissant', 'Brownie', 'Eggless'];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4B2414]/75 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#FFFAF3] rounded-3xl overflow-hidden shadow-2xl border border-[#E6D2BC] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E6D2BC] flex items-center gap-3 bg-[#FFF3E3]">
          <Search className="w-5 h-5 text-[#D9923B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search gelatos, entremets, bakes (e.g. Pistachio, Tiramisu, Croissant)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm sm:text-base text-[#4B2414] placeholder-[#A88878] focus:outline-hidden font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-[#6B5142] hover:text-[#4B2414] px-2 py-1 rounded cursor-pointer font-bold"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#FDE7CF] text-[#4B2414] flex items-center justify-center transition-colors cursor-pointer border border-[#E6D2BC]"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-5 py-3 bg-[#FFF3E3]/60 border-b border-[#E6D2BC] flex items-center gap-1.5 overflow-x-auto text-xs">
          <span className="text-[#6B5142] font-bold mr-1 shrink-0">Popular:</span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3 py-1 bg-white hover:bg-[#FDE7CF] text-[#4B2414] rounded-full border border-[#E6D2BC] transition-colors whitespace-nowrap cursor-pointer text-[11px] font-semibold"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5 divide-y divide-[#E6D2BC]">
          {results.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="font-chunky text-lg text-[#4B2414]">No sweet matches found</p>
              <p className="text-xs text-[#6B5142]">
                Try searching for "Gelato", "Pistachio", or "Tiramisu".
              </p>
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                className="py-3 flex items-center justify-between gap-4 hover:bg-[#FFF3E3] p-2 rounded-2xl transition-colors group"
              >
                <div
                  className="flex items-center gap-3.5 flex-1 cursor-pointer"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FDE7CF] shrink-0 border border-[#E6D2BC]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-chunky text-sm font-bold text-[#4B2414] group-hover:text-[#D9923B]">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-[#6B5142] mt-0.5">
                      <span className="uppercase text-[#D9923B] font-bold">{product.category.replace('-', ' ')}</span>
                      <span>·</span>
                      <span className="tabular-nums font-bold text-[#4B2414]">{formatINR(product.price)}</span>
                      {product.dietary.isEggless && (
                        <>
                          <span>·</span>
                          <span className="text-[#7A8B4A] font-bold">Eggless</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onAddToCart(product)}
                    className="p-2 text-[#4B2414] hover:bg-[#D9923B] hover:text-white rounded-full transition-colors border border-[#E6D2BC] cursor-pointer"
                    title={`Add ${product.name} to cart`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="p-2 text-[#6B5142] hover:text-[#4B2414] cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

