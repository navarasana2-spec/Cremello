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
import { PixelCheckerStamp } from './RetroDecor';
import { ContactFormData } from '../types';
import { CREMELLO_MEDIA } from '../assets/media';

interface ShowcaseBottomSectionsProps {
  onLaunchGame: (chef: ChefVariant, mode: GameMode) => void;
  onReserveTable: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const WHY_PILLARS = [
  {
    title: '72-Hour Lamination',
    body: 'French Normandy butter croissants, cruffins & cakes baked golden every sunrise.',
  },
  {
    title: 'Gelato & Hokkaido Swirl',
    body: 'Authentic Italian pozzetti churns alongside Kyoto Uji matcha & milk soft-serve.',
  },
  {
    title: 'Smashed Brioche Kitchen',
    body: 'Toasted house milk brioche burgers seared fresh with aged cheddar & truffle crema.',
  },
  {
    title: 'Neelankarai Coastal Patio',
    body: 'Warm amber lighting on 27 Beach Rd designed for morning espresso & late scoops.',
  },
];

const CHEFS: Array<{ id: ChefVariant; name: string; swatch: string }> = [
  { id: 'pistachio', name: 'Chef Bronte', swatch: '#7A8B4A' },
  { id: 'berry', name: 'Chef Fragola', swatch: '#F48FB1' },
  { id: 'caramel', name: 'Chef Caramello', swatch: '#F6E27F' },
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
      {/* WHY CREMELLO PILLARS + 3D PIXAR GELATO CHEF ARCADE ON WARM CREAM */}
      <section
        id="why-cremello"
        aria-label="Why Cremello and 3D Arcade"
        className="bg-[#FFF6E5] text-[#4B2414] py-12 sm:py-16 border-b-2 border-[#4B2414]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 4 Craft Pillars */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D9923B]">
                  The Cremello Standard
                </p>
                <h2 className="font-retro text-3xl sm:text-5xl uppercase text-[#4B2414] mt-1">
                  Why Cremello?
                </h2>
              </div>
              <PixelCheckerStamp colorClass="bg-[#F6E27F]" className="hidden sm:grid shrink-0" />
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-[#FFFDF8] rounded-2xl p-5 border-2 border-[#4B2414] retro-badge-shadow space-y-2"
                >
                  <h3 className="font-retro text-lg uppercase text-[#4B2414]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#5C4033] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Pixar Gelato Chef Arcade Strip */}
          <div
            id="arcade-cremello"
            className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border-2 border-[#4B2414] retro-btn-shadow grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D9923B]">
                Interactive Mini-Game · Score 1,500+ for 15% Off (Code: PIXARCHEF15)
              </p>
              <h2 className="font-retro text-3xl sm:text-4xl uppercase text-[#4B2414] [text-wrap:balance]">
                Gelato Chef 3D. Scoop &amp; Serve.
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4033] leading-relaxed max-w-xl">
                Run Chef Cremello across our sunlit 3D Neelankarai courtyard, catch pistachio, berry &amp; caramel scoops in your waffle coppa, and ring the counter bell for waiting guests.
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMode('order_rush')}
                  className={`px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-full border-2 transition-colors cursor-pointer ${
                    selectedMode === 'order_rush'
                      ? 'bg-[#4B2414] text-[#F6E27F] border-[#4B2414]'
                      : 'bg-[#FFF6E5] text-[#4B2414] border-[#4B2414]/25'
                  }`}
                >
                  Order Rush (3,000 Pts)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode('coppa_fiesta')}
                  className={`px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-full border-2 transition-colors cursor-pointer ${
                    selectedMode === 'coppa_fiesta'
                      ? 'bg-[#4B2414] text-[#F6E27F] border-[#4B2414]'
                      : 'bg-[#FFF6E5] text-[#4B2414] border-[#4B2414]/25'
                  }`}
                >
                  Coppa Fiesta (2,500 Pts)
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {CHEFS.map((chef) => (
                  <button
                    key={chef.id}
                    type="button"
                    onClick={() => setSelectedChef(chef.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border-2 transition-colors cursor-pointer ${
                      selectedChef === chef.id
                        ? 'bg-[#D2D0F8] border-[#4B2414] text-[#4B2414]'
                        : 'bg-[#FFF6E5] border-[#4B2414]/20 text-[#5C4033] hover:border-[#4B2414]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#4B2414] shrink-0"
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
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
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
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border-2 border-[#4B2414] bg-[#FFF6E5]">
                <img
                  src={CREMELLO_MEDIA.cremelloHeroGelatoDuo}
                  alt="Cremello Caramel Gelato Sundae and Belgian Chocolate Gelato Cups"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT NEELANKARAI FLAGSHIP + EXACT LOGO FOOTER ON DEEP COCOA */}
      <section
        id="visit-cremello"
        aria-label="Visit Cremello Neelankarai"
        className="bg-[#4B2414] text-[#FFF6E5] py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Store Map Left */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[340px] rounded-3xl overflow-hidden border-2 border-[#37180B] shadow-2xl">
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
                    className={`px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full border-2 cursor-pointer transition-colors ${
                      activeLocationIndex === idx
                        ? 'bg-[#F6E27F] text-[#4B2414] border-[#37180B]'
                        : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24]'
                    }`}
                  >
                    {idx === 0 ? 'Neelankarai Flagship' : 'ECR Express Bar'}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento Location Details & Say Hello Right */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="flex-1 bg-[#FFFDF8] text-[#4B2414] rounded-3xl p-6 border-2 border-[#37180B] flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D9923B]">
                        Cremello Flagship
                      </p>
                      <h2 className="font-retro text-3xl sm:text-4xl uppercase text-[#4B2414] mt-1">
                        Visit Our Parlour
                      </h2>
                    </div>
                    <MapPin className="w-7 h-7 text-[#4B2414] shrink-0" />
                  </div>

                  <p className="font-retro text-lg sm:text-xl uppercase leading-snug text-[#4B2414]">
                    {location.address}
                  </p>

                  <p className="text-xs sm:text-sm text-[#5C4033] leading-relaxed">
                    Two minutes from Neelankarai beach—serving warm French croissants, Italian pozzetti gelato, Hokkaido soft-serve cones &amp; late-night smash burgers.
                  </p>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#5C4033]">
                    <Clock className="w-4 h-4 text-[#D9923B]" />
                    <span>{location.hours}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onReserveTable}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book a Table</span>
                  </button>

                  <a
                    href={`https://maps.google.com/?q=${location.googleMapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#4B2414] bg-[#FFF6E5] border-2 border-[#4B2414] rounded-full hover:bg-[#D2D0F8] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowContactForm((v) => !v)}
                    className="text-xs font-extrabold uppercase underline hover:text-[#D9923B] cursor-pointer"
                  >
                    {showContactForm ? 'Hide Contact Form' : 'Catering & Say Hello →'}
                  </button>
                </div>
              </div>

              {showContactForm ? (
                <div className="bg-[#FFFDF8] text-[#4B2414] rounded-3xl p-5 border-2 border-[#37180B]">
                  {formSubmitted ? (
                    <div className="flex items-center gap-3 text-sm text-[#4B2414]">
                      <CheckCircle2 className="w-5 h-5 text-[#7A8B4A] shrink-0" />
                      <p>Thank you, {formData.fullName}! Our Neelankarai team will reply shortly.</p>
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
                            className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs"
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
                            className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs"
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
                          className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs"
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
                          className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs resize-none"
                        />
                        {formErrors.message && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.message}</p>}
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-extrabold uppercase bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Note</span>
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="bg-[#F6E27F] text-[#4B2414] rounded-3xl p-5 border-2 border-[#37180B] flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#4B2414]/80 block">
                      Walk-ins Welcome Every Day
                    </span>
                    <p className="font-retro text-xl sm:text-2xl uppercase text-[#4B2414] mt-0.5">
                      Monday — Sunday · 08:30 AM — 11:30 PM
                    </p>
                  </div>
                  <a
                    href={`tel:${location.phone.replace(/\s+/g, '')}`}
                    aria-label="Call Cremello Flagship"
                    className="w-11 h-11 rounded-2xl bg-[#FFFDF8] border-2 border-[#4B2414] flex items-center justify-center shrink-0 retro-badge-shadow"
                  >
                    <Phone className="w-5 h-5 text-[#4B2414]" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Footer Featuring Exact Official Cremello Logo */}
          <footer className="pt-8 border-t border-[#6B3B24] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <CremelloLogo size="md" variant="cream" />
              <p className="text-xs text-[#FFF6E5]/75">
                27, Beach Rd, Sri Kapaleeswarar Nagar, Neelankarai, Chennai, Tamil Nadu 600115
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-extrabold uppercase tracking-wider text-[#FFF6E5]/85">
              <button type="button" onClick={() => onScrollToSection('cravings')} className="hover:text-[#F6E27F] cursor-pointer">
                Menu
              </button>
              <button type="button" onClick={() => onScrollToSection('why-cremello')} className="hover:text-[#F6E27F] cursor-pointer">
                About Us
              </button>
              <button type="button" onClick={() => onScrollToSection('arcade-cremello')} className="hover:text-[#F6E27F] cursor-pointer">
                3D Game
              </button>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#37180B] border border-[#6B3B24] flex items-center justify-center text-[#F48FB1] hover:border-[#F6E27F]"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
};
