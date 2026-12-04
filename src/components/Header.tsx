import React, { useState } from 'react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { CremelloLogo } from './CremelloLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onScrollToSection: (sectionId: string) => void;
  onPlayGame: () => void;
}

const NAV_LINKS = [
  { id: 'cravings', label: 'Our Menu' },
  { id: 'why-cremello', label: 'About Us' },
  { id: 'arcade-cremello', label: '3D Game' },
  { id: 'visit-cremello', label: 'Visit Us' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
  onScrollToSection,
  onPlayGame,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF6E5]/95 backdrop-blur-xs border-b-2 border-[#4B2414]/15 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Left Single-Line Editorial Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-extrabold uppercase tracking-wider text-[#4B2414]"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="whitespace-nowrap shrink-0 hover:text-[#D9923B] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden p-2 -ml-2 text-[#4B2414] hover:text-[#D9923B] cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>

        {/* Zone 2: Exact Official Cremello Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center justify-center shrink-0 focus:outline-hidden"
          aria-label="Cremello Home"
        >
          <CremelloLogo size="md" variant="cocoa" />
        </a>

        {/* Zone 3: Reserve + Bag + Primary Butter Yellow CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-block text-xs font-extrabold uppercase tracking-wider text-[#4B2414] hover:text-[#D9923B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reserve
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2 text-[#4B2414] hover:bg-[#FDE7CF] rounded-xl transition-colors cursor-pointer shrink-0"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#4B2414] text-[#F6E27F] text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('cravings')}
            className="px-4 sm:px-5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pb-4 pt-2 border-t border-[#4B2414]/15 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left py-2.5 px-2 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] hover:text-[#D9923B]"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="flex-1 py-2.5 text-xs font-extrabold uppercase rounded-full border-2 border-[#4B2414] text-[#4B2414]"
            >
              Book Table
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPlayGame();
              }}
              className="flex-1 py-2.5 text-xs font-extrabold uppercase rounded-full bg-[#F6E27F] border-2 border-[#4B2414] text-[#4B2414]"
            >
              Play 3D Game
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
