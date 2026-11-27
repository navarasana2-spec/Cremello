import React, { useState } from 'react';
import { Gamepad2, Trophy, Coffee, Award, ArrowRight, Sparkles } from 'lucide-react';
import { ChefVariant, GameMode } from '../../game/gelatoGameLogic';
import { PixelCheckerStamp } from '../RetroDecor';

interface SlideArcadeLoungeProps {
  onLaunchGame: (chef: ChefVariant, mode: GameMode) => void;
  onGoToVisit: () => void;
}

const CHEFS: Array<{
  id: ChefVariant;
  name: string;
  title: string;
  swatch: string;
}> = [
  {
    id: 'pistachio',
    name: 'Chef Bronte',
    title: 'Pistachio Apron',
    swatch: '#7A8B4A',
  },
  {
    id: 'berry',
    name: 'Chef Fragola',
    title: 'Berry Pink Apron',
    swatch: '#F48FB1',
  },
  {
    id: 'caramel',
    name: 'Chef Caramello',
    title: 'Honey Caramel Apron',
    swatch: '#F6E27F',
  },
];

export const SlideArcadeLounge: React.FC<SlideArcadeLoungeProps> = ({
  onLaunchGame,
  onGoToVisit,
}) => {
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
      className="min-h-full flex items-center py-5 sm:py-6 bg-[#4B2414] text-[#FFF6E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: Neo-Retro Mode & Pixar Chef Selector */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#F48FB1]">
                3D Pixar Parlour Arcade
              </p>
              <PixelCheckerStamp colorClass="bg-[#F6E27F]" className="hidden sm:grid w-28" />
            </div>

            <h2 className="font-retro text-4xl sm:text-5xl lg:text-[3.8rem] uppercase text-[#F6E27F]">
              Gelato Chef 3D.
              <br />
              Scoop &amp; Serve.
            </h2>

            <p className="text-sm text-[#FFF6E5]/85 max-w-xl leading-relaxed">
              Run Chef Cremello across our sunlit 3D Neelankarai courtyard, catch pistachio, berry &amp; caramel scoops in your waffle coppa, and ring the counter bell for waiting guests!
            </p>

            {/* Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedMode('order_rush')}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  selectedMode === 'order_rush'
                    ? 'bg-[#F6E27F] text-[#4B2414] border-[#37180B] retro-btn-shadow'
                    : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">
                    Interactive Mode
                  </span>
                  <Sparkles className="w-4 h-4" />
                </div>
                <p className="font-retro text-xl uppercase mt-1">Order Rush · 3,000 Pts</p>
                <p className="text-xs mt-1 opacity-85">
                  Match guest gelato orders &amp; serve on glowing courtyard pads.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMode('coppa_fiesta')}
                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  selectedMode === 'coppa_fiesta'
                    ? 'bg-[#F6E27F] text-[#4B2414] border-[#37180B] retro-btn-shadow'
                    : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24] hover:border-[#F6E27F]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">
                    Arcade Mode
                  </span>
                  <Trophy className="w-4 h-4" />
                </div>
                <p className="font-retro text-xl uppercase mt-1">Coppa Fiesta · 2,500 Pts</p>
                <p className="text-xs mt-1 opacity-85">
                  High-speed scoop combos while dodging bitter cacao sparks.
                </p>
              </button>
            </div>

            {/* 3D Chef Apron Picker */}
            <div className="grid grid-cols-3 gap-3">
              {CHEFS.map((chef) => (
                <button
                  key={chef.id}
                  type="button"
                  onClick={() => setSelectedChef(chef.id)}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    selectedChef === chef.id
                      ? 'bg-[#D2D0F8] text-[#4B2414] border-[#37180B] retro-badge-shadow'
                      : 'bg-[#FFFDF8] text-[#4B2414] border-[#37180B]/30 hover:border-[#F6E27F]'
                  }`}
                >
                  <span
                    className="w-7 h-7 rounded-full border-2 border-[#4B2414] mb-1.5 inline-flex items-center justify-center text-[11px] font-extrabold text-[#4B2414]"
                    style={{ backgroundColor: chef.swatch }}
                  >
                    C
                  </span>
                  <p className="font-retro text-base uppercase leading-tight">{chef.name}</p>
                  <p className="text-[10px] font-semibold text-[#5C4033]">{chef.title}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onLaunchGame(selectedChef, selectedMode)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#37180B] rounded-full retro-btn-shadow cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Launch 3D Pixar Parlour</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onGoToVisit}
                className="inline-flex items-center gap-1.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F6E27F] border-b-2 border-[#F6E27F] hover:text-[#F48FB1] hover:border-[#F48FB1] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Visit Flagship</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {highScore > 0 && (
                <span className="px-4 py-2 rounded-full bg-[#37180B] border border-[#F6E27F]/50 text-xs font-extrabold text-[#F6E27F] tabular-nums">
                  Personal Best: {highScore}
                </span>
              )}
            </div>
          </div>

          {/* Right: Power-Ups & Real Reward Bento Card */}
          <div className="lg:col-span-5 bg-[#FFFDF8] text-[#4B2414] rounded-3xl p-6 sm:p-7 border-2 border-[#37180B] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#4B2414]">
                Power-Ups &amp; Real Rewards
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F48FB1] border border-[#4B2414] text-[10px] font-extrabold uppercase">
                Live WebGL 3D
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#FFF6E5] p-3.5 rounded-2xl border-2 border-[#4B2414] flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#F6E27F] border-2 border-[#4B2414] flex items-center justify-center shrink-0 font-retro text-base">
                  2X
                </span>
                <div>
                  <p className="font-extrabold uppercase text-[#4B2414]">Normandy Croissant Rush</p>
                  <p className="text-[#5C4033] mt-0.5">
                    Doubles points and activates automatic Scoop Magnet for 6 seconds.
                  </p>
                </div>
              </div>

              <div className="bg-[#FFF6E5] p-3.5 rounded-2xl border-2 border-[#4B2414] flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#D2D0F8] border-2 border-[#4B2414] flex items-center justify-center shrink-0">
                  <Coffee className="w-4 h-4 text-[#4B2414]" />
                </span>
                <div>
                  <p className="font-extrabold uppercase text-[#4B2414]">Espresso Turbo Shot</p>
                  <p className="text-[#5C4033] mt-0.5">
                    Increases running speed and resets Spacebar Dash cooldown instantly.
                  </p>
                </div>
              </div>

              <div className="bg-[#F6E27F] p-3.5 rounded-2xl border-2 border-[#4B2414] flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#4B2414] text-[#F6E27F] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-extrabold uppercase text-[#4B2414]">Unlock 15% Off Real Orders</p>
                  <p className="text-[#4B2414] mt-0.5">
                    Score <strong>1,500+ pts</strong> to unlock promo code{' '}
                    <strong className="underline">PIXARCHEF15</strong> in your bag!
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
