import React, { useState } from 'react';
import { ArrowRight, Sparkles, Compass, Gamepad2, Dices, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { PRODUCTS } from '../../data/products';
import { formatINR } from '../../utils/cart-calculator';

interface SlideParlourHeroProps {
  onGoToMenu: () => void;
  onPlayGame: () => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const MOOD_PICKS = [
  { mood: 'Sunlit Coastal', product: PRODUCTS[2], badge: 'Bronte Pistachio' },
  { mood: 'Rich & Velvet', product: PRODUCTS[1], badge: 'Espresso Tiramisu' },
  { mood: 'Golden Crunch', product: PRODUCTS[4], badge: 'Normandy Croissant' },
  { mood: 'Berry Bliss', product: PRODUCTS[5], badge: 'Wild Berry' },
];

export const SlideParlourHero: React.FC<SlideParlourHeroProps> = ({
  onGoToMenu,
  onPlayGame,
  onViewProduct,
  onAddToCart,
}) => {
  const [moodIdx, setMoodIdx] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const activePick = MOOD_PICKS[moodIdx];

  const handleSpinMood = () => {
    setSpinning(true);
    window.setTimeout(() => {
      setMoodIdx((prev) => (prev + 1) % MOOD_PICKS.length);
      setSpinning(false);
    }, 260);
  };

  return (
    <section
      aria-label="Parlour Welcome"
      className="relative min-h-full flex items-center py-6 sm:py-8 bg-[#FFF3E3] overflow-hidden"
    >
      {/* Warm amber & golden atmospheric glow */}
      <div className="absolute top-0 right-1/4 w-[440px] h-[440px] bg-[#FDE7CF] rounded-full filter blur-3xl opacity-60 -z-10 pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-80 h-80 bg-[#FDEEF2]/60 rounded-full filter blur-3xl opacity-50 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFAF3] border border-[#E6D2BC] shadow-xs text-[11px] font-bold uppercase tracking-[0.2em] text-[#4B2414]">
              <span className="w-2 h-2 rounded-full bg-[#7A8B4A]" />
              <span>Modern Gelateria</span>
              <span aria-hidden="true" className="text-[#D9923B]">·</span>
              <span>Italian Charm</span>
              <span aria-hidden="true" className="text-[#E78DA6]">·</span>
              <span>Chennai</span>
            </div>

            <h1 className="font-chunky text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#4B2414] leading-[1.1] [text-wrap:balance]">
              A Little More Sweetness in <span className="italic font-normal text-[#D9923B]">Every Moment.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed max-w-xl">
              Thoughtfully crafted gelatos, laminated pastries and warm café moments — swipe through our 5 interactive parlour rooms or jump straight into Chef Cremello&apos;s 3D world.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onGoToMenu}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 text-[#FFF3E3]" />
              </button>

              <button
                onClick={onPlayGame}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#7A8B4A] hover:bg-[#67773C] rounded-full shadow-md transition-all cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-[#FFF3E3]" />
                <span>Play Pixar 3D Game</span>
              </button>
            </div>

            {/* Interactive Fun Mini-Widget: Spin the Daily Scoop Pairing */}
            <div className="bg-[#FFFAF3] border border-[#E6D2BC] rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={handleSpinMood}
                  aria-label="Spin for a sweet mood pairing"
                  className="w-12 h-12 rounded-xl bg-[#4B2414] text-[#D9923B] flex items-center justify-center shrink-0 hover:bg-[#37180B] transition-transform active:scale-95 cursor-pointer shadow-sm"
                >
                  <Dices className={`w-6 h-6 transition-transform duration-300 ${spinning ? 'rotate-180 scale-110' : ''}`} />
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7A8B4A]">
                      Today&apos;s Mood Spin: {activePick.mood}
                    </span>
                  </div>
                  <p
                    onClick={() => onViewProduct(activePick.product)}
                    className="font-chunky text-sm sm:text-base font-bold text-[#4B2414] truncate cursor-pointer hover:text-[#D9923B]"
                  >
                    {activePick.product.name} · {formatINR(activePick.product.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSpinMood}
                  className="px-3.5 py-2 text-[11px] font-bold text-[#4B2414] bg-[#FDE7CF] hover:bg-[#E6D2BC] rounded-full cursor-pointer"
                >
                  Spin Scoop
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(activePick.product)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-[11px] font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full cursor-pointer"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Hero Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFAF3] aspect-[4/3] sm:aspect-[16/10] bg-[#FDE7CF]">
                <img
                  src="/src/assets/images/hero_cremello_patisserie_1794378226390.jpg"
                  alt="Cremello signature chocolate entremet, golden flaky croissants, and specialty latte"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 text-[11px] px-3 py-1 rounded-full bg-[#D9923B] text-white font-bold shadow-md">
                  Freshly Baked
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4B2414]/95 via-[#4B2414]/45 to-transparent p-5 text-white">
                  <div className="max-w-[78%]">
                    <p className="text-[10px] uppercase tracking-widest text-[#D9923B] font-bold">
                      Neelankarai Beach Rd Atelier
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-[#FFF3E3]">
                      Pure Butter Croissant &amp; Chocolate Entremet
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-5 -right-3 bg-[#FFFAF3] rounded-2xl p-3.5 shadow-xl border border-[#E6D2BC] max-w-[265px] items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFF4E7] flex items-center justify-center shrink-0 border border-[#7A8B4A]/30">
                  <Sparkles className="w-5 h-5 text-[#7A8B4A]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#4B2414]">Il Pozzetto Gelato Coppa</p>
                  <p className="text-[10px] text-[#5C4033] leading-tight">
                    Churned daily in small batches with Bronte pistachio.
                  </p>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 bg-[#4B2414] text-[#FFF3E3] w-20 h-20 rounded-full flex flex-col items-center justify-center text-center p-1.5 shadow-xl border-2 border-[#FFFAF3] rotate-12">
                <span className="text-[8px] uppercase tracking-widest font-bold text-[#D9923B]">Artigianale</span>
                <span className="text-[11px] font-bold font-display leading-tight text-[#FFF3E3]">CREMELLO</span>
                <span className="text-[8px] text-[#E78DA6] font-semibold">Gelato · Bakes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
