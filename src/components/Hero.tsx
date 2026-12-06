import React from 'react';
import { ArrowRight, Sparkles, Compass, Gamepad2 } from 'lucide-react';
import { CREMELLO_MEDIA } from '../assets/media';

interface HeroProps {
  onShopNow: () => void;
  onExploreMenu: () => void;
  onPlayGame: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreMenu, onPlayGame }) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 sm:pt-14 pb-16 sm:pb-24 bg-[#FFF3E3] border-b border-[#E6D2BC]/70">
      {/* Warm amber & golden atmospheric glow using the official brand warmth */}
      <div className="absolute top-0 right-1/4 w-[520px] h-[520px] bg-[#FDE7CF] rounded-full filter blur-3xl opacity-60 -z-10 pointer-events-none" />
      <div className="absolute bottom-12 left-6 w-96 h-96 bg-[#FDEEF2]/60 rounded-full filter blur-3xl opacity-50 -z-10 pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-[#EFF4E7]/60 rounded-full filter blur-3xl opacity-50 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Narrative */}
          <div className="lg:col-span-6 space-y-6 lg:pr-4">
            
            {/* Kicker badge with official palette accents */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFAF3] border border-[#E6D2BC] shadow-xs text-xs font-bold uppercase tracking-[0.22em] text-[#4B2414]">
              <span className="w-2 h-2 rounded-full bg-[#7A8B4A]" />
              <span>Modern Gelateria</span>
              <span aria-hidden="true" className="text-[#D9923B]">·</span>
              <span>Italian Charm</span>
              <span aria-hidden="true" className="text-[#E78DA6]">·</span>
              <span>Daily Bakes</span>
            </div>

            {/* Main Headline with chunky rounded typography */}
            <h1 className="font-chunky text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#4B2414] leading-[1.12] [text-wrap:balance]">
              A Little More Sweetness in <span className="italic font-normal text-[#D9923B]">Every Moment.</span>
            </h1>

            {/* Supporting Prose */}
            <p className="text-base sm:text-lg text-[#5C4033] leading-relaxed max-w-xl font-normal">
              Thoughtfully crafted desserts, delightful bakes and little moments worth celebrating. 
              We bring together classic Italian gelateria soul, European patisserie artistry, and a warm, playful café spirit.
            </p>

            {/* Action Buttons styled in Caramel and Warm Cream */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onShopNow}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer whitespace-nowrap active:scale-98 amber-glow"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 text-[#FFF3E3]" />
              </button>

              <button
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-[#4B2414] bg-[#FFFAF3] hover:bg-[#FDE7CF] border-2 border-[#D9923B]/60 rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#D9923B]" />
                <span>Explore Our Menu</span>
              </button>

              <button
                onClick={onPlayGame}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#7A8B4A] hover:bg-[#67773C] rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-md cursor-pointer whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 text-[#FFF3E3]" />
                <span>Play 3D Gelato Rush</span>
              </button>
            </div>

            {/* Trust Badges strip using Pistachio, Caramel, Gelato Pink */}
            <div className="pt-8 border-t border-[#E6D2BC]/80 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-chunky text-xl font-bold text-[#4B2414] tabular-nums">Bronte</p>
                <p className="text-xs text-[#7A8B4A] font-semibold mt-0.5">DOP Sicilian Pistachio</p>
              </div>
              <div>
                <p className="font-chunky text-xl font-bold text-[#4B2414] tabular-nums">100%</p>
                <p className="text-xs text-[#D9923B] font-semibold mt-0.5">Normandy AOP Butter</p>
              </div>
              <div>
                <p className="font-chunky text-xl font-bold text-[#4B2414] tabular-nums">70%</p>
                <p className="text-xs text-[#E78DA6] font-semibold mt-0.5">Single-Origin Cacao</p>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Hero Visual with Asymmetric Layout */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Main Editorial Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFAF3] aspect-[4/3] sm:aspect-[16/11] bg-[#FDE7CF]">
                <img
                  src={CREMELLO_MEDIA.heroCremelloPatisserie}
                  alt="Cremello signature chocolate entremet, golden flaky croissants, and specialty latte"
                  className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim for bottom caption overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4B2414]/90 via-[#4B2414]/40 to-transparent p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#D9923B] font-bold">Atelier Daily Counter</p>
                      <p className="font-display text-lg font-bold text-[#FFF3E3]">Pure Butter Croissant & Chocolate Entremet</p>
                    </div>
                    <span className="text-xs px-3 py-1 rounded-full bg-[#D9923B] text-white font-bold shadow-xs">
                      Freshly Baked
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Asymmetric Highlight Card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#FFFAF3]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#E6D2BC] max-w-xs items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#EFF4E7] flex items-center justify-center shrink-0 border border-[#7A8B4A]/30">
                  <Sparkles className="w-6 h-6 text-[#7A8B4A]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#4B2414]">Il Pozzetto Gelato Coppa</p>
                  <p className="text-[11px] text-[#5C4033] leading-tight">Churned daily in small batches with authentic Italian machinery.</p>
                </div>
              </div>

              {/* Floating Top-Right Stamp with Brand Direction */}
              <div className="absolute -top-4 -right-4 bg-[#4B2414] text-[#FFF3E3] w-24 h-24 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-xl border-3 border-[#FFFAF3] rotate-12">
                <span className="text-[9px] uppercase tracking-widest font-bold text-[#D9923B]">Artigianale</span>
                <span className="text-xs font-bold font-display leading-tight text-[#FFF3E3]">CREMELLO</span>
                <span className="text-[8px] text-[#E78DA6] font-semibold mt-0.5">Gelato · Bakes</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
