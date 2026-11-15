import React, { useState } from 'react';
import { Gamepad2, Sparkles, Trophy, Coffee, Award, ArrowRight } from 'lucide-react';
import { ChefVariant, GameMode } from '../../game/gelatoGameLogic';

interface SlideArcadeLoungeProps {
  onLaunchGame: (chef: ChefVariant, mode: GameMode) => void;
}

const CHEFS: Array<{
  id: ChefVariant;
  name: string;
  title: string;
  color: string;
  bg: string;
  perk: string;
}> = [
  {
    id: 'pistachio',
    name: 'Chef Bronte',
    title: 'Pistachio Apron',
    color: '#7A8B4A',
    bg: '#EFF4E7',
    perk: 'Classic Sicilian Gelataio style',
  },
  {
    id: 'berry',
    name: 'Chef Fragola',
    title: 'Gelato Pink Apron',
    color: '#E78DA6',
    bg: '#FDEEF2',
    perk: 'Vibrant Berry Patisserie flair',
  },
  {
    id: 'caramel',
    name: 'Chef Caramello',
    title: 'Warm Caramel Apron',
    color: '#D9923B',
    bg: '#FDE7CF',
    perk: 'Golden Honeycomb Master',
  },
];

export const SlideArcadeLounge: React.FC<SlideArcadeLoungeProps> = ({ onLaunchGame }) => {
  const [selectedChef, setSelectedChef] = useState<ChefVariant>('pistachio');
  const [selectedMode, setSelectedMode] = useState<GameMode>('order_rush');

  const highScore = (() => {
    try {
      const saved = localStorage.getItem('cremello_3d_highscore_v2');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  })();

  return (
    <section
      aria-label="3D Pixar Gelato Arcade"
      className="min-h-full flex items-center py-6 sm:py-8 bg-[#FFFAF3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Chef & Mode Selector */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#4B2414]">
              <span className="w-2 h-2 rounded-full bg-[#7A8B4A]" />
              <span>Interactive 3D Parlour Experience</span>
            </div>

            <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4B2414] leading-tight">
              Cremello <span className="italic font-normal text-[#D9923B]">Gelato Chef 3D.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5C4033] max-w-2xl leading-relaxed">
              Step into our sunlit 3D Neelankarai courtyard as animated Chef Cremello! Catch falling scoops in your golden waffle coppa, grab Normandy croissants for 2x Magnet Fever, and serve happy 3D parlour guests at the counter.
            </p>

            {/* Choose Game Mode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedMode('order_rush')}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  selectedMode === 'order_rush'
                    ? 'bg-[#4B2414] text-[#FFF3E3] border-[#D9923B] shadow-md'
                    : 'bg-[#FFF3E3] text-[#4B2414] border-[#E6D2BC] hover:border-[#D9923B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D9923B]">
                    Interactive Mode
                  </span>
                  <Sparkles className="w-4 h-4 text-[#E78DA6]" />
                </div>
                <p className="font-chunky text-lg font-bold mt-1">Order Rush (3,000 pts)</p>
                <p className={`text-xs mt-1 ${selectedMode === 'order_rush' ? 'text-[#FDE7CF]' : 'text-[#5C4033]'}`}>
                  Match 2–3 scoop orders &amp; ring the bell for waiting 3D parlour guests!
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMode('coppa_fiesta')}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  selectedMode === 'coppa_fiesta'
                    ? 'bg-[#4B2414] text-[#FFF3E3] border-[#D9923B] shadow-md'
                    : 'bg-[#FFF3E3] text-[#4B2414] border-[#E6D2BC] hover:border-[#D9923B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#7A8B4A]">
                    Arcade Mode
                  </span>
                  <Trophy className="w-4 h-4 text-[#D9923B]" />
                </div>
                <p className="font-chunky text-lg font-bold mt-1">Coppa Fiesta (2,500 pts)</p>
                <p className={`text-xs mt-1 ${selectedMode === 'coppa_fiesta' ? 'text-[#FDE7CF]' : 'text-[#5C4033]'}`}>
                  Pure endless scoop-stacking combos &amp; dodging bitter cacao sparks!
                </p>
              </button>
            </div>

            {/* Choose 3D Pixar Chef Apron */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B5142] mb-2">
                Select Your 3D Chef Character
              </p>
              <div className="grid grid-cols-3 gap-3">
                {CHEFS.map((chef) => (
                  <button
                    key={chef.id}
                    type="button"
                    onClick={() => setSelectedChef(chef.id)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      selectedChef === chef.id
                        ? 'border-[#4B2414] bg-[#FFF3E3] shadow-sm'
                        : 'border-[#E6D2BC] bg-white hover:border-[#D9923B]'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full border-2 border-[#4B2414] mb-2 flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: chef.color }}
                    >
                      C
                    </div>
                    <p className="font-chunky text-sm font-bold text-[#4B2414]">{chef.name}</p>
                    <p className="text-[11px] text-[#6B5142]">{chef.title}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onLaunchGame(selectedChef, selectedMode)}
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Launch 3D Pixar Parlour</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {highScore > 0 && (
                <div className="px-4 py-2.5 rounded-full bg-[#FDE7CF] border border-[#D9923B]/40 text-xs font-bold text-[#4B2414] tabular-nums">
                  Your Best Score: {highScore}
                </div>
              )}
            </div>
          </div>

          {/* Right: Interactive Rewards & Power-ups Guide Card */}
          <div className="lg:col-span-5 bg-[#4B2414] text-[#FFF3E3] rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#D9923B]/50 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D9923B]">
                Parlour Chef Guide
              </span>
              <span className="px-3 py-1 rounded-full bg-[#7A8B4A] text-white text-[10px] font-bold">
                100% Real-Time 3D
              </span>
            </div>

            <h3 className="font-chunky text-2xl font-bold text-white">
              Power-Ups &amp; Real Rewards
            </h3>

            <div className="space-y-3 text-xs">
              <div className="bg-[#37180B] p-3.5 rounded-2xl border border-[#6B3B24] flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#D9923B] text-white flex items-center justify-center shrink-0 font-bold">
                  2x
                </span>
                <div>
                  <p className="font-bold text-white">Normandy Croissant Rush</p>
                  <p className="text-[#FDE7CF] mt-0.5">
                    Doubles all points and turns your coppa into a scoop magnet for 6 seconds.
                  </p>
                </div>
              </div>

              <div className="bg-[#37180B] p-3.5 rounded-2xl border border-[#6B3B24] flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#7A8B4A] text-white flex items-center justify-center shrink-0">
                  <Coffee className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-bold text-white">Espresso Turbo Shot</p>
                  <p className="text-[#FDE7CF] mt-0.5">
                    Boosts Chef running speed and instantly refreshes your Spacebar Dash!
                  </p>
                </div>
              </div>

              <div className="bg-[#37180B] p-3.5 rounded-2xl border border-[#6B3B24] flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#E78DA6] text-white flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-bold text-white">Unlock 15% Off Your Real Order</p>
                  <p className="text-[#FDE7CF] mt-0.5">
                    Reach <strong>1,500 pts</strong> to unlock promo code{' '}
                    <strong className="text-[#D9923B]">PIXARCHEF15</strong> in your Shopping Bag!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
