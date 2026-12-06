import React, { useState } from 'react';
import {
  MapPin,
  Pin,
  Mail,
  Send,
  CheckCircle2,
  Instagram,
  Phone,
  Navigation,
  Map,
  Image as ImageIcon,
  ArrowLeft,
} from 'lucide-react';
import { STORE_LOCATIONS } from '../../data/products';
import { InteractiveStoreMap } from '../InteractiveStoreMap';
import { CremelloLogo } from '../CremelloLogo';
import { RetroMarquee } from '../RetroDecor';
import { ContactFormData } from '../../types';
import { CREMELLO_MEDIA } from '../../assets/media';

interface SlideVisitContactProps {
  onReserveTable: () => void;
  onSelectSlide: (slideIndex: number) => void;
}

export const SlideVisitContact: React.FC<SlideVisitContactProps> = ({
  onReserveTable,
  onSelectSlide,
}) => {
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
  const [showMapView, setShowMapView] = useState(false);
  const [showSayHelloDrawer, setShowSayHelloDrawer] = useState(false);

  const location = STORE_LOCATIONS[activeLocationIndex];

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  // Contact form state
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setNewsletterError('Please provide a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your full name.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Please enter a valid email.';
    if (!formData.phone.trim() || formData.phone.length < 8) errors.phone = 'Please enter a valid phone.';
    if (!formData.message.trim() || formData.message.length < 10)
      errors.message = 'Please enter at least 10 characters.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setFormSubmitted(true);
  };

  return (
    <section
      aria-label="Visit Us and Contact"
      className="min-h-full flex flex-col justify-between bg-[#4B2414] text-[#FFF6E5]"
    >
      {/* Top Full-Width Butter Yellow Marquee Ribbon matching Screenshot 1 */}
      <RetroMarquee
        items={[
          'GELATO',
          'NEELANKARAI',
          'CROISSANTS',
          'TIRAMISU',
          'AFFOGATO',
          'CHEESECAKE',
        ]}
        bgClass="bg-[#F6E27F]"
        textClass="text-[#4B2414]"
        tilted={false}
      />

      {/* Main Content Split matching Screenshot 1 */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* LEFT: Cocoa Studio Cup Showcase or Live Interactive Map Toggle */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[380px] aspect-square rounded-3xl overflow-hidden bg-[#4B2414] border-2 border-[#6B3B24]">
              {showMapView ? (
                <div className="w-full h-full">
                  <InteractiveStoreMap
                    locationIndex={activeLocationIndex}
                    storeName={location.name}
                    storeArea={location.area}
                    address={location.address}
                    googleMapsQuery={location.googleMapsQuery}
                  />
                </div>
              ) : (
                <img
                  src={CREMELLO_MEDIA.cremelloAtelierDuoCocoa}
                  alt="Cremello Caramel Affogato and Pistachio Cold Brew floating cups"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMapView((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-[#F6E27F] text-[#4B2414] border-2 border-[#37180B] retro-badge-shadow cursor-pointer"
              >
                {showMapView ? <ImageIcon className="w-3.5 h-3.5" /> : <Map className="w-3.5 h-3.5" />}
                <span>{showMapView ? 'Show Studio Cups' : 'Interactive Map'}</span>
              </button>

              {STORE_LOCATIONS.map((loc, idx) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => setActiveLocationIndex(idx)}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-full border cursor-pointer ${
                    activeLocationIndex === idx
                      ? 'bg-[#D2D0F8] text-[#4B2414] border-[#4B2414]'
                      : 'bg-[#37180B] text-[#FFF6E5] border-[#6B3B24]'
                  }`}
                >
                  {idx === 0 ? 'Neelankarai' : 'ECR Bar'}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Bento Address Card + Tall Vertical Lavender "SAY HELLO" + Butter Yellow Hours Card */}
          <div className="lg:col-span-7">
            {showSayHelloDrawer ? (
              <div className="bg-[#FFFDF8] text-[#4B2414] rounded-3xl p-5 sm:p-6 border-2 border-[#37180B] shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#D9923B]">
                      Atelier Concierge &amp; Sweet Club
                    </p>
                    <h3 className="font-retro text-2xl uppercase text-[#4B2414]">Say Hello to Cremello</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSayHelloDrawer(false)}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-extrabold uppercase bg-[#F6E27F] border-2 border-[#4B2414] rounded-full cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                </div>

                {formSubmitted ? (
                  <div className="bg-[#FFF6E5] border-2 border-[#7A8B4A] rounded-2xl p-5 text-center space-y-2">
                    <CheckCircle2 className="w-7 h-7 text-[#7A8B4A] mx-auto" />
                    <p className="font-retro text-xl uppercase">Message Received!</p>
                    <p className="text-xs text-[#5C4033]">
                      Thanks, {formData.fullName}. Our Neelankarai team will reply shortly.
                    </p>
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
                          className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs text-[#4B2414]"
                        />
                        {formErrors.fullName && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.fullName}</p>}
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number *"
                          aria-label="Phone Number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs text-[#4B2414]"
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
                        className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs text-[#4B2414]"
                      />
                      {formErrors.email && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.email}</p>}
                    </div>
                    <div>
                      <textarea
                        rows={2}
                        placeholder="Custom cakes, gelato cart catering, or table inquiries *"
                        aria-label="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-xl text-xs text-[#4B2414] resize-none"
                      />
                      {formErrors.message && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2 text-xs font-extrabold uppercase bg-[#F6E27F] border-2 border-[#4B2414] rounded-full retro-btn-shadow cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}

                {/* Newsletter Box */}
                <div className="pt-3 border-t border-[#4B2414]/15 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#4B2414]">
                    Join The Sweet Club (15% Off Code: SWEETWELCOME)
                  </p>
                  {newsletterSubscribed ? (
                    <p className="text-xs font-bold text-[#7A8B4A]">
                      Welcome! Apply code <span className="underline">SWEETWELCOME</span> at checkout.
                    </p>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                      <input
                        type="email"
                        placeholder="Enter your email..."
                        aria-label="Newsletter email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 px-3.5 py-2 bg-[#FFF6E5] border border-[#4B2414]/25 rounded-full text-xs text-[#4B2414]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-extrabold uppercase bg-[#4B2414] text-[#F6E27F] rounded-full cursor-pointer"
                      >
                        Join
                      </button>
                    </form>
                  )}
                  {newsletterError && <p className="text-[10px] text-red-600">{newsletterError}</p>}
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {/* Top Bento Row: Cream Address Card + Vertical Lavender SAY HELLO */}
                <div className="grid grid-cols-12 gap-3.5 items-stretch">
                  <div className="col-span-9 sm:col-span-10 bg-[#FFFDF8] text-[#4B2414] rounded-3xl p-5 sm:p-6 border-2 border-[#37180B] flex flex-col justify-between min-h-[175px]">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-[#6B5142]">Cremello is here</span>
                      <MapPin className="w-7 h-7 text-[#4B2414] shrink-0" strokeWidth={1.75} />
                    </div>

                    <div className="space-y-2 pt-4">
                      <p className="font-retro text-xl sm:text-2xl uppercase leading-tight text-[#4B2414]">
                        {location.address}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={`https://maps.google.com/?q=${location.googleMapsQuery}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase underline hover:text-[#D9923B]"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>Get Directions</span>
                        </a>
                        <button
                          type="button"
                          onClick={onReserveTable}
                          className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase underline hover:text-[#D9923B] cursor-pointer"
                        >
                          <span>Book a Table</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Tall Vertical Lavender "SAY HELLO" Card */}
                  <button
                    type="button"
                    onClick={() => setShowSayHelloDrawer(true)}
                    className="col-span-3 sm:col-span-2 bg-[#D2D0F8] hover:bg-[#C3C0F5] text-[#4B2414] rounded-3xl p-3 border-2 border-[#37180B] flex flex-col items-center justify-between retro-btn-shadow cursor-pointer"
                    aria-label="Open Contact and Sweet Club form"
                  >
                    <Mail className="w-6 h-6 mt-1" strokeWidth={1.8} />
                    <span
                      className="font-retro text-base sm:text-lg uppercase tracking-wider"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      Say Hello
                    </span>
                  </button>
                </div>

                {/* Wide Butter Yellow Hours Bento Card */}
                <div className="bg-[#F6E27F] text-[#4B2414] rounded-3xl p-5 sm:p-6 border-2 border-[#37180B] flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#4B2414]/80 block">See you there</span>
                    <p className="font-retro text-xl sm:text-2xl uppercase text-[#4B2414] mt-1">
                      Monday — Sunday · 08:30 AM — 11:30 PM
                    </p>
                  </div>
                  <Pin className="w-7 h-7 text-[#4B2414] shrink-0 rotate-12" strokeWidth={1.75} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Links & Logo Row matching bottom of Screenshot 1 */}
        <div className="pt-4 border-t border-[#6B3B24] grid grid-cols-2 sm:grid-cols-4 gap-4 items-center text-xs">
          <div className="col-span-2 sm:col-span-1 space-y-1">
            <CremelloLogo size="sm" variant="cream" showTagline={false} />
            <p className="text-[11px] text-[#FFF6E5]/75">
              Artisanal gelato. Slow coastal moments.
            </p>
          </div>

          <div>
            <p className="font-retro text-sm uppercase tracking-wider text-[#F6E27F]">Quick Link</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[#FFF6E5]/85">
              <button type="button" onClick={() => onSelectSlide(0)} className="hover:text-[#F6E27F] cursor-pointer">
                Parlour
              </button>
              <button type="button" onClick={() => onSelectSlide(1)} className="hover:text-[#F6E27F] cursor-pointer">
                Menu
              </button>
              <button type="button" onClick={() => onSelectSlide(2)} className="hover:text-[#F6E27F] cursor-pointer">
                Story
              </button>
              <button type="button" onClick={() => onSelectSlide(3)} className="hover:text-[#F6E27F] cursor-pointer">
                3D Game
              </button>
            </div>
          </div>

          <div>
            <p className="font-retro text-sm uppercase tracking-wider text-[#F6E27F]">Connect</p>
            <p className="text-[11px] text-[#FFF6E5]/85 mt-1">{location.phone}</p>
            <p className="text-[11px] text-[#FFF6E5]/70 truncate">{location.email}</p>
          </div>

          <div className="flex items-center sm:justify-end gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-[#37180B] border border-[#6B3B24] flex items-center justify-center text-[#F48FB1] hover:border-[#F6E27F]"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`tel:${location.phone.replace(/\s+/g, '')}`}
              aria-label="Call Cremello"
              className="w-8 h-8 rounded-full bg-[#37180B] border border-[#6B3B24] flex items-center justify-center text-[#F6E27F] hover:border-[#F6E27F]"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
