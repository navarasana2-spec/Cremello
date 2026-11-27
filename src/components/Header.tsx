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
  { id: 'visit-cremello', label: 'Locations' },
  { id: 'arcade-cremello', label: '3D Game' },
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
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 border-b border-[#1C1A19]/10 px-4 sm:px-8">
      <div className="h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Left Text Nav Links (Single-line matching Reference Showcase) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-[11px] font-extrabold uppercase tracking-wider text-[#1C1A19]"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#EA7612] ${
                link.id === 'cravings' ? 'text-[#EA7612]' : 'text-[#1C1A19]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile Left Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden p-2 -ml-2 text-[#1C1A19] hover:text-[#EA7612] cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>

        {/* Zone 2: Centered Chunky Caramel Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center justify-center shrink-0 focus:outline-hidden"
          aria-label="Cremello Home"
        >
          <CremelloLogo size="sm" variant="caramel" showTagline={false} />
        </a>

        {/* Zone 3: Right Actions (Bag, Reserve, Dark Pill Order CTA) */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#1C1A19] hover:text-[#EA7612] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reserve
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-1.5 text-[#1C1A19] hover:text-[#EA7612] cursor-pointer shrink-0"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-[#EA7612] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('cravings')}
            className="px-4 sm:px-5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white bg-[#1C1A19] hover:bg-[#EA7612] rounded-full btn-tactile whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pb-4 pt-2 border-t border-[#1C1A19]/10 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left py-2.5 px-2 text-xs font-extrabold uppercase tracking-wider text-[#1C1A19] hover:text-[#EA7612]"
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
              className="flex-1 py-2.5 text-xs font-extrabold uppercase rounded-full border border-[#1C1A19] text-[#1C1A19]"
            >
              Book Table
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPlayGame();
              }}
              className="flex-1 py-2.5 text-xs font-extrabold uppercase rounded-full bg-[#EA7612] text-white"
            >
              Play 3D Game
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
