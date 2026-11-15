import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Calendar,
  Send,
  CheckCircle2,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { STORE_LOCATIONS } from '../../data/products';
import { InteractiveStoreMap } from '../InteractiveStoreMap';
import { ContactFormData } from '../../types';

interface SlideVisitContactProps {
  onReserveTable: () => void;
}

type FinaleTab = 'visit' | 'contact';

export const SlideVisitContact: React.FC<SlideVisitContactProps> = ({ onReserveTable }) => {
  const [activeTab, setActiveTab] = useState<FinaleTab>('visit');
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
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
      className="min-h-full flex flex-col justify-center py-6 sm:py-8 bg-[#FFF3E3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-5">
        {/* Header + Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4B2414]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B4A]" />
              <span>Neelankarai Beach Road · Chennai</span>
            </div>
            <h2 className="font-chunky text-2xl sm:text-4xl font-bold text-[#4B2414] mt-1">
              Come Visit Us &amp; <span className="italic font-normal text-[#D9923B]">Say Ciao.</span>
            </h2>
          </div>

          <div className="inline-flex p-1 bg-[#FDE7CF] rounded-full border border-[#E6D2BC] self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('visit')}
              className={`px-4 py-2 text-xs font-bold rounded-full cursor-pointer ${
                activeTab === 'visit' ? 'bg-[#4B2414] text-white' : 'text-[#5C4033]'
              }`}
            >
              Flagship &amp; Hours
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('contact')}
              className={`px-4 py-2 text-xs font-bold rounded-full cursor-pointer ${
                activeTab === 'contact' ? 'bg-[#4B2414] text-white' : 'text-[#5C4033]'
              }`}
            >
              Message &amp; Sweet Club
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Switches cleanly between Visit Info and Contact/Newsletter */}
          <div className="lg:col-span-5 bg-[#FFFAF3] rounded-3xl p-6 border border-[#E6D2BC] shadow-xs flex flex-col justify-between">
            {activeTab === 'visit' ? (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {STORE_LOCATIONS.map((loc, idx) => (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => setActiveLocationIndex(idx)}
                      className={`px-3.5 py-1.5 text-[11px] font-bold rounded-full cursor-pointer ${
                        activeLocationIndex === idx
                          ? 'bg-[#4B2414] text-white'
                          : 'bg-[#FDE7CF] text-[#4B2414]'
                      }`}
                    >
                      {loc.area}
                    </button>
                  ))}
                </div>

                <div>
                  <h3 className="font-chunky text-xl font-bold text-[#4B2414]">{location.name}</h3>
                  <p className="text-xs text-[#6B5142] mt-0.5">{location.seating}</p>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FFF3E3] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                      <MapPin className="w-4 h-4 text-[#D9923B]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#4B2414] uppercase tracking-wider text-[10px]">Address</p>
                      <p className="text-[#5C4033] mt-0.5">{location.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FFF3E3] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                      <Clock className="w-4 h-4 text-[#D9923B]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#4B2414] uppercase tracking-wider text-[10px]">Hours</p>
                      <p className="text-[#5C4033] mt-0.5">{location.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#FFF3E3] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                      <Phone className="w-4 h-4 text-[#D9923B]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#4B2414] uppercase tracking-wider text-[10px]">Contact</p>
                      <p className="text-[#5C4033] font-semibold mt-0.5">{location.phone}</p>
                      <p className="text-[#6B5142]">{location.email}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6D2BC] flex flex-wrap gap-2.5">
                  <a
                    href={`https://maps.google.com/?q=${location.googleMapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={onReserveTable}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#4B2414] bg-[#FDE7CF] hover:bg-[#E6D2BC] rounded-full cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#D9923B]" />
                    <span>Book Table</span>
                  </button>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Cremello on Instagram"
                    className="px-3.5 py-2.5 rounded-full bg-[#4B2414] text-[#FFF3E3] inline-flex items-center justify-center"
                  >
                    <Instagram className="w-4 h-4 text-[#E78DA6]" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {formSubmitted ? (
                  <div className="bg-[#FFF3E3] border border-[#7A8B4A]/40 rounded-2xl p-6 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#7A8B4A] mx-auto" />
                    <h4 className="font-chunky text-lg font-bold text-[#4B2414]">Message Received!</h4>
                    <p className="text-xs text-[#5C4033]">
                      Thank you, {formData.fullName}. Our atelier concierge will reply within 12 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ fullName: '', email: '', phone: '', inquiryType: 'general', message: '' });
                      }}
                      className="text-xs font-bold text-[#D9923B] underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <input
                          type="text"
                          placeholder="Full Name *"
                          aria-label="Full Name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-3.5 py-2 bg-[#FFF3E3] border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414]"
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
                          className="w-full px-3.5 py-2 bg-[#FFF3E3] border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414]"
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
                        className="w-full px-3.5 py-2 bg-[#FFF3E3] border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414]"
                      />
                      {formErrors.email && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.email}</p>}
                    </div>

                    <div>
                      <textarea
                        rows={2}
                        placeholder="Custom cakes, gelato cart catering, or feedback *"
                        aria-label="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2 bg-[#FFF3E3] border border-[#E6D2BC] rounded-xl text-xs text-[#4B2414] resize-none"
                      />
                      {formErrors.message && <p className="text-[10px] text-red-600 mt-0.5">{formErrors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}

                {/* Newsletter Box */}
                <div className="pt-3 border-t border-[#E6D2BC] space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#D9923B]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E78DA6]" />
                    <span>Join The Cremello Circle (15% Off)</span>
                  </div>
                  {newsletterSubscribed ? (
                    <p className="text-xs text-[#7A8B4A] font-bold">
                      Welcome! Use code <span className="text-[#D9923B]">SWEETWELCOME</span> in your bag.
                    </p>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                      <input
                        type="email"
                        placeholder="Enter email for secret bakes..."
                        aria-label="Newsletter email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 px-3.5 py-2 bg-[#FFF3E3] border border-[#E6D2BC] rounded-full text-xs text-[#4B2414]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-bold text-white bg-[#4B2414] rounded-full cursor-pointer"
                      >
                        Join
                      </button>
                    </form>
                  )}
                  {newsletterError && <p className="text-[10px] text-red-600">{newsletterError}</p>}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Interactive Neelankarai Store Map */}
          <div className="lg:col-span-7 min-h-[360px] flex flex-col">
            <InteractiveStoreMap
              locationIndex={activeLocationIndex}
              storeName={location.name}
              storeArea={location.area}
              address={location.address}
              googleMapsQuery={location.googleMapsQuery}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
