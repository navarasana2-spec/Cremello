import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Check, Sparkles, AlertCircle, Heart } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/cart-calculator';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4B2414]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#FFFAF3] rounded-3xl overflow-hidden shadow-2xl border border-[#E6D2BC] my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#4B2414] shadow-md border border-[#E6D2BC] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close delicacy details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Delicacy Image */}
          <div className="relative aspect-square md:aspect-auto md:h-full bg-[#FDE7CF]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.isChefSpecial && (
              <div className="absolute top-4 left-4 bg-[#E78DA6] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Chef's Masterpiece
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Dietary */}
              <div className="flex items-center justify-between text-xs pr-10">
                <span className="uppercase tracking-widest font-bold text-[#D9923B]">
                  {product.category.replace('-', ' ')}
                </span>
                <div className="flex items-center gap-1.5">
                  {product.dietary.isEggless && (
                    <span className="bg-[#EFF4E7] text-[#7A8B4A] text-[10px] font-bold px-2 py-0.5 rounded-sm border border-[#7A8B4A]/30">
                      Eggless
                    </span>
                  )}
                  {product.dietary.containsNuts && (
                    <span className="bg-[#FDEEF2] text-[#B85775] text-[10px] font-medium px-2 py-0.5 rounded-sm">
                      Contains Nuts
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Price */}
              <div>
                <h3 className="font-chunky text-2xl font-bold text-[#4B2414] leading-tight">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-chunky text-2xl font-bold text-[#4B2414] tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  {product.servings && (
                    <span className="text-xs text-[#6B5142]">/ {product.servings}</span>
                  )}
                </div>
              </div>

              {/* Narrative Description */}
              <p className="text-xs sm:text-sm text-[#5C4033] leading-relaxed">
                {product.longDescription || product.description}
              </p>

              {/* Tasting Notes */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5142] block mb-1.5">
                  Tasting Notes
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.tastingNotes.map((note, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FFF3E3] text-[#4B2414] text-xs px-2.5 py-1 rounded-md border border-[#E6D2BC] font-medium"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredients List */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5142] block mb-1.5">
                  Artisanal Ingredients
                </span>
                <p className="text-xs text-[#6B5142] leading-relaxed">
                  {product.ingredients.join(', ')}
                </p>
              </div>
            </div>

            {/* Bottom Actions: Quantity Selector & Add to Cart */}
            <div className="pt-4 border-t border-[#E6D2BC] space-y-3">
              <div className="flex items-center justify-between gap-4">
                
                {/* Quantity Stepper */}
                <div className="inline-flex items-center border border-[#E6D2BC] rounded-full bg-[#FFF3E3] p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-7 h-7 rounded-full bg-white text-[#4B2414] hover:bg-[#FDE7CF] flex items-center justify-center transition-colors disabled:opacity-40 cursor-pointer shadow-xs"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center font-bold text-xs tabular-nums text-[#4B2414]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 rounded-full bg-white text-[#4B2414] hover:bg-[#FDE7CF] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal Preview */}
                <div className="text-right">
                  <span className="text-[10px] text-[#6B5142] block font-bold">Subtotal</span>
                  <span className="font-chunky font-bold text-base text-[#4B2414] tabular-nums">
                    {formatINR(product.price * quantity)}
                  </span>
                </div>

              </div>

              {/* Add Button */}
              <button
                onClick={handleAdd}
                disabled={added}
                className={`w-full py-3.5 px-6 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-md cursor-pointer ${
                  added
                    ? 'bg-[#7A8B4A] text-white'
                    : 'bg-[#D9923B] hover:bg-[#C57E28] text-white active:scale-98 amber-glow-sm'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#FFF3E3]" />
                    <span>Add to Shopping Bag</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

