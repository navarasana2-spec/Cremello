import React from 'react';
import { Coffee, Music, Sparkles, Gamepad2, IceCream } from 'lucide-react';
import { CREMELLO_MEDIA } from '../assets/media';

interface ExperienceProps {
  onVisitClick: () => void;
  onReserveClick: () => void;
  onPlayGame: () => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onVisitClick, onReserveClick, onPlayGame }) => {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-[#FFF3E3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E78DA6]" />
            <span>The Parlour & Atmosphere</span>
            <span aria-hidden="true" className="text-[#D9923B]">·</span>
            <span>Italian Charm & Good Vibes</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
            More Than Desserts. <span className="italic font-normal text-[#D9923B]">It's a Feeling.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5C4033] leading-relaxed">
            Step through our brass-arched doors into a warm glow of amber lights, the aroma of freshly pulled espresso,
            churning Italian gelato pozzetti, and laughter shared over warm pastries.
          </p>
        </div>

        {/* Feature Visual Spread: Warm Amber Italian Gelateria Counter */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-16 aspect-[16/9] bg-[#FDE7CF]">
          <img
            src={CREMELLO_MEDIA.gelateriaItalianCounter}
            alt="Warm glowing amber lighted Italian gelateria counter with brass pozzetti tubs, marble counters, and cafe seating"
            className="w-full h-full object-cover transform hover:scale-101 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />

          {/* Scrim Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/92 via-[#4B2414]/40 to-transparent flex flex-col justify-end p-6 sm:p-12 text-white">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D9923B] block mb-2">
                The Gelato & Pastry Bar
              </span>
              <p className="font-chunky text-2xl sm:text-3xl font-bold leading-tight text-[#FFF3E3]">
                Designed for slow afternoons, sweet discoveries, and unforgettable celebrations.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <button
                  onClick={onReserveClick}
                  className="px-7 py-3 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-md transition-all cursor-pointer whitespace-nowrap active:scale-98 amber-glow"
                >
                  Reserve a Table
                </button>
                <button
                  onClick={onVisitClick}
                  className="px-7 py-3 text-xs font-bold text-[#4B2414] bg-[#FFFAF3] hover:bg-[#FDE7CF] border border-[#E6D2BC] rounded-full transition-all cursor-pointer whitespace-nowrap"
                >
                  View Locations & Hours
                </button>
                <button
                  onClick={onPlayGame}
                  className="inline-flex items-center gap-2 px-7 py-3 text-xs font-bold text-white bg-[#7A8B4A] hover:bg-[#67773C] rounded-full shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <Gamepad2 className="w-4 h-4 text-[#FFF3E3]" />
                  <span>Play 3D Gelato Rush</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Lifestyle Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-[#FFFAF3] p-8 rounded-3xl border border-[#E6D2BC] shadow-xs space-y-3 hover:border-[#7A8B4A]/60 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#EFF4E7] text-[#7A8B4A] flex items-center justify-center border border-[#7A8B4A]/30">
              <IceCream className="w-6 h-6" />
            </div>
            <h3 className="font-chunky text-lg font-bold text-[#4B2414]">Il Pozzetto Gelato</h3>
            <p className="text-xs text-[#6B5142] leading-relaxed">
              Traditional recessed Italian wells keeping authentic Sicilian pistachio, nocciola, and dark cacao at silky scoop temperature.
            </p>
          </div>

          <div className="bg-[#FFFAF3] p-8 rounded-3xl border border-[#E6D2BC] shadow-xs space-y-3 hover:border-[#D9923B]/60 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#FDE7CF] text-[#D9923B] flex items-center justify-center border border-[#D9923B]/30">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-chunky text-lg font-bold text-[#4B2414]">Single-Origin Brews</h3>
            <p className="text-xs text-[#6B5142] leading-relaxed">
              Chikmagalur Arabica beans roasted in small batches, paired thoughtfully for authentic affogatos and velvety flat whites.
            </p>
          </div>

          <div className="bg-[#FFFAF3] p-8 rounded-3xl border border-[#E6D2BC] shadow-xs space-y-3 hover:border-[#E78DA6]/60 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#FDEEF2] text-[#E78DA6] flex items-center justify-center border border-[#E78DA6]/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-chunky text-lg font-bold text-[#4B2414]">Celebrations & Gifting</h3>
            <p className="text-xs text-[#6B5142] leading-relaxed">
              Custom celebration entremets and embossed luxury pastel gift boxes tied with silk ribbon for birthdays and festive sharing.
            </p>
          </div>

          <div className="bg-[#FFFAF3] p-8 rounded-3xl border border-[#E6D2BC] shadow-xs space-y-3 hover:border-[#4B2414]/60 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#4B2414] text-[#FFF3E3] flex items-center justify-center">
              <Music className="w-6 h-6" />
            </div>
            <h3 className="font-chunky text-lg font-bold text-[#4B2414]">Curated Soundscapes</h3>
            <p className="text-xs text-[#6B5142] leading-relaxed">
              Warm acoustic jazz, Italian vintage soul, and modern indie beats that create a comforting, relaxing café haven.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

