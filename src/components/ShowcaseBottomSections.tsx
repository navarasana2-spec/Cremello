import React, { useState } from 'react';
import {
  Gamepad2,
  MapPin,
  Navigation,
  Phone,
  Instagram,
  Send,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { ChefVariant, GameMode } from '../game/gelatoGameLogic';
import { STORE_LOCATIONS } from '../data/products';
import { InteractiveStoreMap } from './InteractiveStoreMap';
import { CremelloLogo } from './CremelloLogo';
import { ContactFormData } from '../types';

interface ShowcaseBottomSectionsProps {
  onLaunchGame: (chef: ChefVariant, mode: GameMode) => void;
  onReserveTable: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const CHEFS: Array<{ id: ChefVariant; name: string; apron: string; swatch: string }> = [
  { id: 'pistachio', name: 'Chef Bronte', apron: 'Pistachio Apron', swatch: '#7A8B4A' },
  { id: 'berry', name: 'Chef Fragola', apron: 'Berry Apron', swatch: '#E78DA6' },
  { id: 'caramel', name: 'Chef Caramello', apron: 'Caramel Apron', swatch: '#EA7612' },
];

export const ShowcaseBottomSections: React.FC<ShowcaseBottomSectionsProps> = ({
  onLaunchGame,
  onReserveTable,
  onScrollToSection,
}) => {
  const [selectedChef, setSelectedChef] = useState<ChefVariant>('pistachio');
  const [selectedMode, setSelectedMode] = useState<GameMode>('order_rush');
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  const location = STORE_LOCATIONS[activeLocationIndex];

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const highScore = (() => {
    try {
      const saved = localStorage.getItem('cremello_3d_highscore_v2');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  })();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email required.';
    if (!formData.phone.trim() || formData.phone.length < 8) errors.phone = 'Valid phone required.';
    if (!formData.message.trim() || formData.message.length < 10) errors.message = 'At least 10 characters.';
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setFormSubmitted(true);
  };

  return (
    <>
      {/* 3D PIXAR GELATO CHEF ARCADE STRIP */}
      <section
        id="arcade-cremello"
        aria-label="3D Pixar Gelato Chef Arcade"
        className="px-5 sm:px-10 lg:px-14 py-10 bg-[#FFF6E5] border-t border-[#1C1A19]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EA7612]">
              Interactive Mini-Game · Win 15% Off Code PIXARCHEF15
            </p>
            <h2 className="font-groovy text-3xl sm:text-4xl uppercase text-[#1C1A19] [text-wrap:balance]">
              Gelato Chef 3D. Scoop &amp; Serve.
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E55] leading-relaxed max-w-xl">
              Step into our sunlit 3D Neelankarai courtyard, catch pistachio, berry &amp; caramel scoops in your waffle coppa, and ring the bell for waiting guests. Score 1,500+ pts for 15% off real treats!
            </p>

            {/* Mode + Chef Selector */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedMode('order_rush')}
                className={`px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  selectedMode === 'order_rush'
                    ? 'bg-[#1C1A19] text-white'
                    : 'bg-white text-[#1C1A19] border border-[#1C1A19]/15'
                }`}
              >
                Order Rush (3,000 Pts)
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode('coppa_fiesta')}
                className={`px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  selectedMode === 'coppa_fiesta'
                    ? 'bg-[#1C1A19] text-white'
                    : 'bg-white text-[#1C1A19] border border-[#1C1A19]/15'
                }`}
              >
                Coppa Fiesta (2,500 Pts)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {CHEFS.map((chef) => (
                <button
                  key={chef.id}
                  type="button"
                  onClick={() => setSelectedChef(chef.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    selectedChef === chef.id
                      ? 'bg-white border-[#1C1A19] text-[#1C1A19]'
                      : 'bg-white/60 border-[#1C1A19]/15 text-[#6B5E55] hover:border-[#1C1A19]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: chef.swatch }}
                  />
                  <span>{chef.name}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onLaunchGame(selectedChef, selectedMode)}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white bg-[#EA7612] hover:bg-[#1C1A19] rounded-full btn-tactile cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Play 3D Parlour</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {highScore > 0 && (
                <span className="text-xs font-extrabold text-[#4B2414] tabular-nums">
                  Personal Best: {highScore} pts
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#FFF6E5] border border-[#1C1A19]/10">
              <img
                src="/src/assets/images/cremello_hero_gelato_duo_1795515735970.jpg"
                alt="Cremello Caramel Gelato Sundae and Belgian Chocolate Gelato Cups"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VISIT NEELANKARAI FLAGSHIP & INTERACTIVE MAP */}
      <section
        id="visit-cremello"
        aria-label="Visit Cremello Neelankarai"
        className="px-5 sm:px-10 lg:px-14 py-12 bg-[#FFFDF9] border-t border-[#1C1A19]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Map Left */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[320px] rounded-2xl overflow-hidden border border-[#1C1A19]/15">
              <InteractiveStoreMap
                locationIndex={activeLocationIndex}
                storeName={location.name}
                storeArea={location.area}
                address={location.address}
                googleMapsQuery={location.googleMapsQuery}
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {STORE_LOCATIONS.map((loc, idx) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => setActiveLocationIndex(idx)}
                  className={`px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                    activeLocationIndex === idx
                      ? 'bg-[#1C1A19] text-white'
                      : 'bg-[#FFF6E5] text-[#4B2414] hover:bg-[#EA7612]/15'
                  }`}
                >
                  {idx === 0 ? 'Neelankarai Flagship' : 'ECR Express Bar'}
                </button>
              ))}
            </div>
          </div>

          {/* Location Details & Concierge Right */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-groovy text-3xl sm:text-4xl uppercase text-[#EA7612]">
                Visit Our Parlour
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E55] mt-1.5">
                Walk in for warm butter croissants, Hokkaido soft-serve, smashed burgers &amp; gelato till midnight.
              </p>

              <div className="mt-5 space-y-3 border-t border-[#1C1A19]/10 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#EA7612] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#1C1A19]">
                      {location.name}
                    </p>
                    <p className="text-sm font-medium text-[#4B2414] mt-0.5">{location.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#EA7612] shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-[#4B2414]">{location.hours}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onReserveTable}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white bg-[#1C1A19] hover:bg-[#EA7612] rounded-full btn-tactile cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book a Table</span>
                </button>

                <a
                  href={`https://maps.google.com/?q=${location.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1C1A19] border border-[#1C1A19]/20 rounded-full hover:border-[#EA7612] hover:text-[#EA7612]"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowContactForm((v) => !v)}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#EA7612] hover:text-[#1C1A19] underline cursor-pointer"
                >
                  {showContactForm ? 'Hide Message Form' : 'Catering & Contact →'}
                </button>
              </div>
            </div>

            {showContactForm && (
              <div className="rounded-2xl bg-[#FFF6E5] p-5 border border-[#1C1A19]/10">
                {formSubmitted ? (
                  <div className="flex items-center gap-3 text-sm text-[#4B2414]">
                    <CheckCircle2 className="w-5 h-5 text-[#7A8B4A] shrink-0" />
                    <p>Thank you, {formData.fullName}! Our Neelankarai team will contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-2.5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <input
                          type="text"
                          placeholder="Full Name *"
                          aria-label="Full Name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-3.5 py-2 bg-white border border-[#1C1A19]/15 rounded-xl text-xs"
                        />
                        {formErrors.fullName && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.fullName}</p>}
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone *"
                          aria-label="Phone Number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2 bg-white border border-[#1C1A19]/15 rounded-xl text-xs"
                        />
                        {formErrors.phone && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.phone}</p>}
                      </div>
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2 bg-white border border-[#1C1A19]/15 rounded-xl text-xs"
                      />
                      {formErrors.email && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.email}</p>}
                    </div>
                    <div>
                      <textarea
                        rows={2}
                        placeholder="Custom cakes, party gelato cart, or table inquiry *"
                        aria-label="Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2 bg-white border border-[#1C1A19]/15 rounded-xl text-xs resize-none"
                      />
                      {formErrors.message && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-extrabold uppercase tracking-wider bg-[#1C1A19] text-white rounded-full cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Note</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CLEAN EDITORIAL FOOTER INSIDE SHEET */}
      <footer className="bg-[#1C1A19] text-white px-5 sm:px-10 lg:px-14 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <CremelloLogo size="sm" variant="cream" showTagline={true} />
            <p className="text-xs text-white/65">
              27, Beach Rd, Sri Kapaleeswarar Nagar, Neelankarai, Chennai 600115
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-wider text-white/80">
            <button type="button" onClick={() => onScrollToSection('cravings')} className="hover:text-[#EA7612] cursor-pointer">
              Menu
            </button>
            <button type="button" onClick={() => onScrollToSection('why-cremello')} className="hover:text-[#EA7612] cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => onScrollToSection('arcade-cremello')} className="hover:text-[#EA7612] cursor-pointer">
              3D Game
            </button>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#EA7612]">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`tel:${location.phone.replace(/\s+/g, '')}`} aria-label="Call Cremello" className="hover:text-[#EA7612]">
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
