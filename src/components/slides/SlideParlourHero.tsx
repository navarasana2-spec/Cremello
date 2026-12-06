import React, { useState } from 'react';
import { ArrowRight, Dices, Gamepad2, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { PRODUCTS } from '../../data/products';
import { formatINR } from '../../utils/cart-calculator';
import { PixelCheckerStamp, RetroMarquee } from '../RetroDecor';
import { CREMELLO_MEDIA } from '../../assets/media';

interface SlideParlourHeroProps {
  onGoToMenu: () => void;
  onGoToVisit: () => void;
  onPlayGame: () => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const MOOD_PICKS = [
  { mood: 'Sunlit Coastal', product: PRODUCTS[2] },
  { mood: 'Rich & Velvet', product: PRODUCTS[1] },
  { mood: 'Golden Crunch', product: PRODUCTS[4] },
  { mood: 'Berry Bliss', product: PRODUCTS[6] },
];

export const SlideParlourHero: React.FC<SlideParlourHeroProps> = ({
  onGoToMenu,
  onGoToVisit,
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
    }, 220);
  };

  return (
    <section
      aria-label="Parlour Welcome"
      className="relative min-h-full flex flex-col justify-between bg-[#FFF6E5] overflow-hidden"
    >
      {/* Subtle light butter-cream organic backdrop wave */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, #FFFDF8 0%, #FFF6E5 55%, #FDE7CF 100%)',
        }}
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4 sm:py-5">
        {/* Top-Right Pastel Yellow Pixel Checker Stamp */}
        <PixelCheckerStamp
          colorClass="bg-[#F6E27F]"
          className="hidden md:grid absolute top-3 right-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center w-full">
          {/* LEFT COLUMN: Bold Condensed Neo-Retro Headline + CTAs + Interactive Mood Spin */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#4B2414]">
              Neelankarai Gelateria · Pastry Atelier
            </p>

            <h1 className="font-retro text-5xl sm:text-6xl lg:text-[4.35rem] uppercase text-[#4B2414] [text-wrap:balance]">
              Good Gelato.
              <br />
              Sweet Moments.
            </h1>

            <p className="text-sm sm:text-[15px] text-[#5C4033] leading-relaxed max-w-md">
              Rich, velvety, and churned daily in small Italian batches—crafted from pure Normandy butter and Sicilian Bronte pistachios to brighten every moment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onGoToMenu}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Sweetness</span>
              </button>

              <button
                type="button"
                onClick={onGoToVisit}
                className="inline-flex items-center gap-1.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] border-b-2 border-[#4B2414] hover:text-[#D9923B] hover:border-[#D9923B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Visit Our Café</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onPlayGame}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#D2D0F8] border-2 border-[#4B2414] rounded-full retro-badge-shadow hover:bg-[#F48FB1] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>Play 3D</span>
              </button>
            </div>

            {/* Interactive Fun Mini-Bar: Daily Mood Spin */}
            <div className="bg-[#FFFDF8] border-2 border-[#4B2414] rounded-2xl p-3 flex items-center justify-between gap-3 retro-badge-shadow max-w-md">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={handleSpinMood}
                  aria-label="Spin for a sweet mood pairing"
                  className="w-10 h-10 rounded-xl bg-[#D2D0F8] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Dices
                    className={`w-5 h-5 transition-transform duration-200 ${
                      spinning ? 'rotate-180 scale-110' : ''
                    }`}
                  />
                </button>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B5142] truncate">
                    Mood Pick · {activePick.mood}
                  </p>
                  <button
                    type="button"
                    onClick={() => onViewProduct(activePick.product)}
                    className="w-full font-bold text-xs sm:text-sm text-[#4B2414] hover:text-[#D9923B] truncate block text-left cursor-pointer"
                  >
                    {activePick.product.name} · {formatINR(activePick.product.price)}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleSpinMood}
                  className="px-3 py-1.5 text-[11px] font-extrabold uppercase bg-[#F6E27F] border border-[#4B2414] text-[#4B2414] rounded-full cursor-pointer"
                >
                  Spin
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(activePick.product)}
                  className="px-3 py-1.5 text-[11px] font-extrabold uppercase bg-[#4B2414] text-[#F6E27F] rounded-full cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Seamless Studio Gelato & Espresso Duo Image */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-3xl overflow-hidden border-2 border-[#4B2414]/10 shadow-xl bg-[#FFF6E5]">
              <img
                src={CREMELLO_MEDIA.cremelloHeroGelatoDuo}
                alt="Cremello Caramel Gelato Sundae and Belgian Chocolate Iced Gelato Cup"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Crisp Condensed Editorial Stats (22+, 12K+, 75+) */}
          <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-center gap-5 lg:gap-7 lg:pl-6">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 w-full">
              <div>
                <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">22+</p>
                <p className="text-xs font-semibold text-[#5C4033] mt-0.5">Gelato Flavours</p>
              </div>
              <div>
                <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">12K+</p>
                <p className="text-xs font-semibold text-[#5C4033] mt-0.5">Happy Guests</p>
              </div>
              <div>
                <p className="font-retro text-3xl sm:text-4xl text-[#4B2414] tabular-nums">75+</p>
                <p className="text-xs font-semibold text-[#5C4033] mt-0.5">Daily Bakes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tilted Bubblegum Pink Marquee Ribbon */}
      <div className="relative z-10 pb-2 pt-1 overflow-hidden shrink-0">
        <RetroMarquee
          items={[
            'GELATO',
            'TIRAMISU',
            'CROISSANTS',
            'CHEESECAKE',
            'SUNDAES',
            'AFFOGATO',
            'BONBONS',
          ]}
          bgClass="bg-[#F48FB1]"
          textClass="text-[#4B2414]"
          tilted={true}
        />
      </div>
    </section>
  );
};
