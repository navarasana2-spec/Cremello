import React, { useState } from 'react';
import { Gamepad2, ZoomIn, X, Calendar, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/products';

interface SlideStoryVibesProps {
  onReserveClick: () => void;
  onPlayGame: () => void;
  onGoToArcade: () => void;
}

type StudioTab = 'experience' | 'story' | 'gallery';

const STORY_STEPS = [
  {
    num: '01',
    title: 'Small-Batch Italian Gelato',
    subtitle: 'Traditional pozzetti wells churned daily in Neelankarai.',
    image: '/src/assets/images/gelateria_italian_counter_1794379941127.jpg',
  },
  {
    num: '02',
    title: '72-Hour Butter Lamination',
    subtitle: 'Pure AOP Normandy butter baked into crisp honeycomb croissants.',
    image: '/src/assets/images/story_pastry_craft_1794378226900.jpg',
  },
  {
    num: '03',
    title: 'Espresso & Sunlit Gatherings',
    subtitle: 'Chikmagalur single-origin brews & coastal good vibes.',
    image: '/src/assets/images/cafe_cremello_interior_1794378228385.jpg',
  },
];

export const SlideStoryVibes: React.FC<SlideStoryVibesProps> = ({
  onReserveClick,
  onPlayGame,
  onGoToArcade,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('experience');
  const [storyStepIdx, setStoryStepIdx] = useState(0);
  const [activePhoto, setActivePhoto] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const currentStory = STORY_STEPS[storyStepIdx];

  return (
    <section
      aria-label="Our Story, Experience, and Gallery"
      className="min-h-full flex flex-col justify-between bg-[#FFFDF8] text-[#4B2414]"
    >
      {/* Top Full-Width Cocoa & Cream Checkerboard Ribbon matching Screenshot 4 */}
      <div className="h-9 sm:h-11 w-full checker-cocoa-cream border-b-2 border-[#4B2414] shrink-0" />

      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4 sm:py-5 space-y-4">
        {/* Top Interactive Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#4B2414]">
            The Cremello Experience · Atelier Heritage
          </p>

          <div className="inline-flex p-1 bg-[#FFF6E5] rounded-full border-2 border-[#4B2414]">
            {(
              [
                { id: 'experience', label: 'Parlour Feeling' },
                { id: 'story', label: 'Craft Story' },
                { id: 'gallery', label: 'Photo Gallery' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#4B2414] text-[#F6E27F]'
                    : 'text-[#4B2414] hover:bg-[#F6E27F]/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1 & TAB 2: Magazine Editorial Split matching Screenshot 4 */}
        {(activeTab === 'experience' || activeTab === 'story') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Side: Huge Condensed Headline + Yellow CTAs + Mood Keywords + Mini Photo Strip */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <h2 className="font-retro text-4xl sm:text-5xl lg:text-[3.7rem] uppercase text-[#4B2414] [text-wrap:balance]">
                {activeTab === 'experience' ? (
                  <>
                    Come for the Gelato.
                    <br />
                    Stay for the Moment.
                  </>
                ) : (
                  <>
                    {currentStory.num}. {currentStory.title}
                  </>
                )}
              </h2>

              <p className="text-sm text-[#5C4033] max-w-md leading-relaxed">
                {activeTab === 'experience'
                  ? 'Every scoop is churned fresh with Sicilian Bronte pistachios and golden honey—crafted to turn quick coffee runs into slow coastal memories.'
                  : currentStory.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onPlayGame}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Play 3D Game</span>
                </button>
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#FFF6E5] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Table</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToArcade}
                  className="inline-flex items-center gap-1.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] border-b-2 border-[#4B2414] hover:text-[#D9923B] hover:border-[#D9923B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>3D Arcade</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Clean Outlined Keyword Badges */}
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#4B2414]">
                <span className="px-3 py-1 rounded-full border border-[#4B2414]/25 bg-[#FFF6E5]">
                  Cozy Corners
                </span>
                <span className="px-3 py-1 rounded-full border border-[#4B2414]/25 bg-[#FFF6E5]">
                  Churned Daily
                </span>
                <span className="px-3 py-1 rounded-full border border-[#4B2414]/25 bg-[#FFF6E5]">
                  Warm Amber Light
                </span>
              </div>

              {/* 4-Photo Mini Filmstrip matching bottom strip of Screenshot 4 */}
              <div className="grid grid-cols-4 gap-2.5 pt-1">
                {GALLERY_ITEMS.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhoto(item)}
                    className="group relative aspect-square rounded-2xl overflow-hidden border-2 border-[#4B2414]/20 hover:border-[#4B2414] cursor-pointer shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Featured Editorial Photo with Floating 01 / 02 / 03 Numbered Circles */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#4B2414] shadow-xl aspect-[16/11] bg-[#FDE7CF]">
                <img
                  src={currentStory.image}
                  alt={currentStory.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/80 via-transparent to-transparent flex items-end p-5">
                  <div className="pl-12">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6E27F]">
                      Chapter {currentStory.num}
                    </p>
                    <p className="font-retro text-2xl uppercase text-[#FFF6E5]">
                      {currentStory.title}
                    </p>
                  </div>
                </div>

                {/* Floating 01 / 02 / 03 Interactive Selector Circles matching Screenshot 4 */}
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex flex-col gap-2.5">
                  {STORY_STEPS.map((st, idx) => (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setStoryStepIdx(idx)}
                      aria-label={`Select story step ${st.num}`}
                      className={`w-9 h-9 rounded-full text-xs font-extrabold border-2 cursor-pointer transition-transform ${
                        storyStepIdx === idx
                          ? 'bg-[#F6E27F] text-[#4B2414] border-[#4B2414] scale-110 retro-badge-shadow'
                          : 'bg-[#4B2414]/80 text-[#FFF6E5] border-[#FFF6E5]/50 hover:bg-[#4B2414]'
                      }`}
                    >
                      {st.num}
                    </button>
                  ))}
                </div>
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
                className="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer border-2 border-[#4B2414] bg-[#FFF6E5] retro-btn-shadow"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/85 via-transparent to-transparent flex items-end justify-between p-3 text-white">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#F6E27F]">
                      {item.tag}
                    </span>
                    <h3 className="font-retro text-base uppercase leading-tight">{item.title}</h3>
                  </div>
                  <ZoomIn className="w-4 h-4 text-[#FFF6E5] shrink-0" />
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
              className="relative max-w-3xl w-full bg-[#FFF6E5] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#4B2414]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#F6E27F] border-2 border-[#4B2414] text-[#4B2414] flex items-center justify-center cursor-pointer"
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
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9923B]">
                    {activePhoto.tag}
                  </span>
                  <h3 className="font-retro text-2xl uppercase text-[#4B2414]">{activePhoto.title}</h3>
                  <p className="text-xs text-[#5C4033] mt-0.5">{activePhoto.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="px-5 py-2 text-xs font-extrabold uppercase bg-[#4B2414] text-[#F6E27F] rounded-full cursor-pointer"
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
