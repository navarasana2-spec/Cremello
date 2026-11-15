import React, { useState } from 'react';
import { Search, ShoppingBag, Menu as MenuIcon, X, Calendar, Sparkles, Gamepad2 } from 'lucide-react';
import { CremelloLogo } from './CremelloLogo';

export interface SlideDef {
  id: number;
  label: string;
  shortLabel: string;
}

export const CREMELLO_SLIDES: SlideDef[] = [
  { id: 0, label: 'Parlour', shortLabel: '01 Parlour' },
  { id: 1, label: 'Menu & Shop', shortLabel: '02 Menu' },
  { id: 2, label: 'Story & Vibes', shortLabel: '03 Story' },
  { id: 3, label: '3D Arcade', shortLabel: '04 3D Game' },
  { id: 4, label: 'Visit & Chat', shortLabel: '05 Visit' },
];

interface HeaderProps {
  activeSlide: number;
  cartCount: number;
  onSelectSlide: (slideIndex: number) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenReservation: () => void;
  onPlayGame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSlide,
  cartCount,
  onSelectSlide,
  onOpenCart,
  onOpenSearch,
  onOpenReservation,
  onPlayGame,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSlidePick = (index: number) => {
    setMobileMenuOpen(false);
    onSelectSlide(index);
  };

  return (
    <div className="shrink-0 z-40">
      {/* Slim announcement strip */}
      <aside
        aria-label="Announcement"
        className="hidden sm:flex bg-[#4B2414] text-[#FFF3E3] text-[11px] py-1.5 px-4 text-center tracking-wider font-medium items-center justify-center gap-2"
      >
        <Sparkles className="w-3 h-3 text-[#D9923B]" />
        <span>Swipe Left/Right Across 5 Parlour Rooms · Fresh Gelato Churned Daily · Free Delivery Above ₹999</span>
      </aside>

      <header className="w-full bg-[#FFF3E3] border-b border-[#E6D2BC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleSlidePick(0)}
            className="text-left group cursor-pointer focus:outline-hidden rounded-sm shrink-0 flex items-center"
            aria-label="Cremello Gelato and Patisserie Home"
          >
            <CremelloLogo size="sm" variant="cocoa" showTagline={true} />
          </button>

          {/* 5 Swiping App Slide Tabs */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-xs lg:text-sm font-bold text-[#4B2414]" aria-label="Slide Navigation">
            {CREMELLO_SLIDES.map((slide) => {
              const isActive = activeSlide === slide.id;
              return (
                <button
                  key={slide.id}
                  onClick={() => handleSlidePick(slide.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'text-[#D9923B]' : 'text-[#4B2414] hover:text-[#D9923B]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{slide.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#D9923B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#4B2414] hover:text-[#D9923B] hover:bg-[#FDE7CF] rounded-full transition-colors cursor-pointer"
              aria-label="Search menu and delicacies"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={onOpenCart}
              className="relative p-2 text-[#4B2414] hover:text-[#D9923B] hover:bg-[#FDE7CF] rounded-full transition-colors cursor-pointer"
              aria-label={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#D9923B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={onPlayGame}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#7A8B4A] hover:bg-[#67773C] rounded-full transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-[#FFF3E3]" />
              <span>Play 3D</span>
            </button>

            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#FFF3E3]" />
              <span>Book Table</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#4B2414] hover:bg-[#FDE7CF] rounded-xl cursor-pointer"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFF3E3] border-b border-[#E6D2BC] px-4 pt-2 pb-4 space-y-1.5">
            {CREMELLO_SLIDES.map((slide) => (
              <button
                key={slide.id}
                onClick={() => handleSlidePick(slide.id)}
                className={`block w-full text-left py-2 px-3 rounded-xl text-sm font-bold ${
                  activeSlide === slide.id
                    ? 'bg-[#4B2414] text-[#FFF3E3]'
                    : 'text-[#4B2414] hover:bg-[#FDE7CF]'
                }`}
              >
                {slide.shortLabel}
              </button>
            ))}

            <div className="pt-2 border-t border-[#E6D2BC] flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-[#D9923B] rounded-full"
              >
                Book Table
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPlayGame();
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-[#7A8B4A] rounded-full"
              >
                Play 3D Game
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
