import React, { useState } from 'react';
import { Coffee, Music, Sparkles, IceCream, ZoomIn, X, Gamepad2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/products';

interface SlideStoryVibesProps {
  onReserveClick: () => void;
  onPlayGame: () => void;
}

type StudioTab = 'story' | 'experience' | 'gallery';

export const SlideStoryVibes: React.FC<SlideStoryVibesProps> = ({
  onReserveClick,
  onPlayGame,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('story');
  const [activePhoto, setActivePhoto] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  return (
    <section
      aria-label="Our Story, Experience, and Gallery"
      className="min-h-full flex flex-col justify-center py-6 sm:py-8 bg-[#FFFAF3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-5">
        {/* Top Header + Interactive Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D2BC] pb-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4B2414]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B4A]" />
              <span>Atelier Heritage &amp; Café Soul</span>
            </div>
            <h2 className="font-chunky text-2xl sm:text-4xl font-bold text-[#4B2414] mt-1">
              Made for the Love of <span className="italic font-normal text-[#D9923B]">Something Sweet.</span>
            </h2>
          </div>

          <div className="inline-flex p-1 bg-[#FDE7CF] rounded-full border border-[#E6D2BC] self-start md:self-auto">
            {(
              [
                { id: 'story', label: 'Our Craft Story' },
                { id: 'experience', label: 'Parlour Feeling' },
                { id: 'gallery', label: 'Visual Gallery' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#4B2414] text-white shadow-xs'
                    : 'text-[#5C4033] hover:text-[#4B2414]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: OUR STORY */}
        {activeTab === 'story' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3] bg-[#FDE7CF]">
                <img
                  src="/src/assets/images/story_pastry_craft_1794378226900.jpg"
                  alt="Artisanal patisserie chef delicately applying gold leaf in sunlit atelier"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9923B]">
                    Master Craftsman Counter
                  </span>
                  <p className="font-display text-sm font-semibold text-[#FFF3E3]">
                    Every layer balanced to the millimetre, every batch churned fresh.
                  </p>
                </div>
              </div>
              <div className="hidden sm:block absolute -top-3 -right-3 bg-[#4B2414] text-[#FFF3E3] px-4 py-3 rounded-2xl shadow-lg border border-[#D9923B]/40">
                <p className="text-[9px] uppercase tracking-wider text-[#D9923B] font-bold">Lamination</p>
                <p className="font-chunky text-xl font-bold text-white">72 Hours</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#FFF3E3] p-4 rounded-2xl border border-[#E6D2BC]">
                  <span className="font-chunky text-xl font-bold text-[#D9923B]">01</span>
                  <h3 className="font-chunky text-base font-bold text-[#4B2414] mt-1">
                    Italian Gelateria Soul
                  </h3>
                  <p className="text-xs text-[#5C4033] mt-1 leading-relaxed">
                    Traditional pozzetti wells kept at ideal velvety scoop temperature, paired with flaky morning laminations.
                  </p>
                </div>
                <div className="bg-[#FFF3E3] p-4 rounded-2xl border border-[#E6D2BC]">
                  <span className="font-chunky text-xl font-bold text-[#7A8B4A]">02</span>
                  <h3 className="font-chunky text-base font-bold text-[#4B2414] mt-1">
                    Zero Shortcuts
                  </h3>
                  <p className="text-xs text-[#5C4033] mt-1 leading-relaxed">
                    Normandy AOP butter, Bronte DOP Sicilian pistachios, 70% Valrhona chocolate, and Madagascar vanilla.
                  </p>
                </div>
                <div className="bg-[#FFF3E3] p-4 rounded-2xl border border-[#E6D2BC]">
                  <span className="font-chunky text-xl font-bold text-[#E78DA6]">03</span>
                  <h3 className="font-chunky text-base font-bold text-[#4B2414] mt-1">
                    Joyful Gatherings
                  </h3>
                  <p className="text-xs text-[#5C4033] mt-1 leading-relaxed">
                    Crafted to turn everyday coffee catch-ups and milestone cakes into sunlit coastal memories.
                  </p>
                </div>
              </div>

              <div className="bg-[#FFF3E3] p-4 rounded-2xl border border-[#E6D2BC] flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#4B2414] text-[#D9923B] flex items-center justify-center font-chunky text-lg font-bold shrink-0">
                  C
                </div>
                <div>
                  <p className="font-display italic text-sm sm:text-base text-[#4B2414]">
                    &ldquo;Life is too short for ordinary cake. Treat sweetness as an art form.&rdquo;
                  </p>
                  <p className="text-[11px] text-[#7A8B4A] uppercase tracking-wider font-bold mt-0.5">
                    The Cremello Atelier Collective
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: THE PARLOUR EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/10] bg-[#FDE7CF]">
              <img
                src="/src/assets/images/gelateria_italian_counter_1794379941127.jpg"
                alt="Warm glowing amber lighted Italian gelateria counter with brass pozzetti tubs"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/90 via-[#4B2414]/30 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="font-chunky text-xl sm:text-2xl font-bold text-[#FFF3E3]">
                  More Than Desserts. It&apos;s a Feeling.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onReserveClick}
                    className="px-5 py-2 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full cursor-pointer"
                  >
                    Reserve a Table
                  </button>
                  <button
                    type="button"
                    onClick={onPlayGame}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#7A8B4A] hover:bg-[#67773C] rounded-full cursor-pointer"
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    <span>Enter 3D Parlour</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFF3E3] p-5 rounded-2xl border border-[#E6D2BC] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#EFF4E7] text-[#7A8B4A] flex items-center justify-center">
                  <IceCream className="w-5 h-5" />
                </div>
                <h3 className="font-chunky text-base font-bold text-[#4B2414]">Il Pozzetto Gelato</h3>
                <p className="text-xs text-[#6B5142] leading-relaxed">
                  Recessed Italian wells keeping Sicilian pistachio, nocciola &amp; dark cacao silky smooth.
                </p>
              </div>
              <div className="bg-[#FFF3E3] p-5 rounded-2xl border border-[#E6D2BC] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#FDE7CF] text-[#D9923B] flex items-center justify-center">
                  <Coffee className="w-5 h-5" />
                </div>
                <h3 className="font-chunky text-base font-bold text-[#4B2414]">Single-Origin Brews</h3>
                <p className="text-xs text-[#6B5142] leading-relaxed">
                  Small-batch Chikmagalur Arabica pulled fresh for authentic affogatos and flat whites.
                </p>
              </div>
              <div className="bg-[#FFF3E3] p-5 rounded-2xl border border-[#E6D2BC] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#FDEEF2] text-[#E78DA6] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-chunky text-base font-bold text-[#4B2414]">Celebrations &amp; Gifting</h3>
                <p className="text-xs text-[#6B5142] leading-relaxed">
                  Custom milestone entremets &amp; embossed pastel ribbon gift boxes.
                </p>
              </div>
              <div className="bg-[#FFF3E3] p-5 rounded-2xl border border-[#E6D2BC] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#4B2414] text-[#FFF3E3] flex items-center justify-center">
                  <Music className="w-5 h-5" />
                </div>
                <h3 className="font-chunky text-base font-bold text-[#4B2414]">Curated Soundscapes</h3>
                <p className="text-xs text-[#6B5142] leading-relaxed">
                  Warm acoustic jazz &amp; Italian vintage soul creating a cozy seaside haven.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VISUAL GALLERY */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                onClick={() => setActivePhoto(item)}
                className="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer border border-[#E6D2BC] bg-[#FFF3E3] shadow-xs hover:shadow-lg transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/85 via-transparent to-transparent flex items-end justify-between p-3 text-white">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#D9923B]">
                      {item.tag}
                    </span>
                    <h3 className="font-chunky text-sm font-bold leading-tight">{item.title}</h3>
                  </div>
                  <ZoomIn className="w-4 h-4 text-[#FFF3E3] shrink-0" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Modal */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-[#4B2414]/85 flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-[#FFF3E3] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D9923B]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#4B2414] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[16/10] w-full bg-[#FDE7CF]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D9923B]">
                    {activePhoto.tag}
                  </span>
                  <h3 className="font-chunky text-xl font-bold text-[#4B2414]">{activePhoto.title}</h3>
                  <p className="text-xs text-[#5C4033] mt-0.5">{activePhoto.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="px-4 py-2 text-xs font-bold bg-[#4B2414] text-white rounded-full cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
