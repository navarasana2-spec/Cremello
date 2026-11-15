import React, { useState } from 'react';
import { Instagram, Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { ContactFormData } from '../types';
import { CremelloLogo, CremelloBrandWave } from './CremelloLogo';

interface ContactFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onNavigateSection }) => {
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

    if (!formData.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      errors.message = 'Please share a message with at least 10 characters.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);
  };

  return (
    <footer id="contact" className="bg-[#4B2414] text-[#FFF3E3] pt-16 pb-12 border-t border-[#37180B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Logo & Wave Ribbon */}
        <div className="flex flex-col items-center justify-center pb-12 border-b border-[#6B3B24]">
          <CremelloLogo size="lg" variant="cream" showTagline={true} />
        </div>

        {/* Top Split: Contact Form & Instagram Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-14 border-b border-[#6B3B24]">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D9923B] block mb-2">
                Get In Touch
              </span>
              <h3 className="font-chunky text-3xl font-bold text-white tracking-tight">
                Crafting Your Special Moment
              </h3>
              <p className="text-sm text-[#FDE7CF] mt-2 leading-relaxed">
                Planning a custom celebration cake, wedding catering, private gelato cart, or have a question about ingredients? 
                Send our culinary team a note.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-[#37180B] border border-[#D9923B]/50 rounded-2xl p-8 text-center space-y-3 animate-in fade-in duration-300">
                <div className="w-12 h-12 bg-[#D9923B]/20 text-[#D9923B] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-chunky text-xl font-bold text-white">Message Received with Delight</h4>
                <p className="text-xs text-[#FFF3E3] max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.fullName}. Our patisserie concierge will be in touch within 12 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ fullName: '', email: '', phone: '', inquiryType: 'general', message: '' });
                  }}
                  className="mt-2 text-xs text-[#D9923B] underline underline-offset-4 cursor-pointer font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#FFF3E3] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#37180B] border border-[#6B3B24] rounded-xl text-white placeholder-[#A88878] text-xs focus:outline-hidden focus:border-[#D9923B] transition-colors"
                    />
                    {formErrors.fullName && <p className="text-[11px] text-[#FC8181] mt-1">{formErrors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#FFF3E3] mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#37180B] border border-[#6B3B24] rounded-xl text-white placeholder-[#A88878] text-xs focus:outline-hidden focus:border-[#D9923B] transition-colors"
                    />
                    {formErrors.phone && <p className="text-[11px] text-[#FC8181] mt-1">{formErrors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#FFF3E3] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="priya@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#37180B] border border-[#6B3B24] rounded-xl text-white placeholder-[#A88878] text-xs focus:outline-hidden focus:border-[#D9923B] transition-colors"
                    />
                    {formErrors.email && <p className="text-[11px] text-[#FC8181] mt-1">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-inquiry" className="block text-xs font-semibold text-[#FFF3E3] mb-1">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-inquiry"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value as any })}
                      className="w-full px-4 py-2.5 bg-[#37180B] border border-[#6B3B24] rounded-xl text-white text-xs focus:outline-hidden focus:border-[#D9923B] transition-colors"
                    >
                      <option value="general">General Inquiry & Feedback</option>
                      <option value="celebration-cake">Custom Celebration Cake</option>
                      <option value="catering">Gelato Cart & Event Catering</option>
                      <option value="franchise">Franchise & New Outlets</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#FFF3E3] mb-1">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Tell us about your event date, flavour preferences, or celebration ideas..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#37180B] border border-[#6B3B24] rounded-xl text-white placeholder-[#A88878] text-xs focus:outline-hidden focus:border-[#D9923B] transition-colors resize-none"
                  />
                  {formErrors.message && <p className="text-[11px] text-[#FC8181] mt-1">{formErrors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full transition-all shadow-md cursor-pointer amber-glow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Instagram & Social Presence */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D9923B] block mb-2">
                  Social Diary
                </span>
                <h3 className="font-chunky text-2xl font-bold text-white tracking-tight">
                  Follow @cremellogelato
                </h3>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#37180B] hover:bg-[#2A1208] text-[#FFF3E3] rounded-full text-xs font-bold transition-colors border border-[#6B3B24]"
              >
                <Instagram className="w-4 h-4 text-[#E78DA6]" />
                <span>Instagram</span>
              </a>
            </div>

            <p className="text-xs text-[#FDE7CF] leading-relaxed">
              Tag <span className="text-white font-bold">#CremelloMoments</span> in your posts for a chance to be featured on our weekly parlour board.
            </p>

            {/* Curated 4-image Instagram grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { img: '/src/assets/images/hero_cremello_patisserie_1794378226390.jpg', caption: 'Morning croissants' },
                { img: '/src/assets/images/gelato_creations_amber_1794379940828.jpg', caption: 'Artisanal Gelato Coppa' },
                { img: '/src/assets/images/dessert_berry_cheesecake_1794378227294.jpg', caption: 'Berry Cheesecake' },
                { img: '/src/assets/images/gelateria_italian_counter_1794379941127.jpg', caption: 'Gelateria Counter' },
              ].map((item, idx) => (
                <div key={idx} className="group relative aspect-square rounded-2xl overflow-hidden bg-[#37180B] border border-[#6B3B24]">
                  <img
                    src={item.img}
                    alt={item.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#4B2414]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                    <Instagram className="w-5 h-5 text-[#E78DA6]" />
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Subscription Box */}
            <div className="bg-[#37180B] rounded-2xl p-6 border border-[#6B3B24] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9923B]">
                <Sparkles className="w-3.5 h-3.5 text-[#E78DA6]" />
                <span>The Sweet Letter</span>
              </div>
              <h4 className="font-chunky text-lg font-bold text-white">Join the Cremello Circle</h4>
              <p className="text-xs text-[#FDE7CF]">
                Receive private invitations to seasonal gelato tastings, secret bakes, and 15% off your first online order.
              </p>

              {newsletterSubscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#FFF3E3] bg-[#2A1208] p-3 rounded-xl border border-[#7A8B4A]">
                  <CheckCircle2 className="w-4 h-4 text-[#7A8B4A]" />
                  <span>Welcome to the circle! Use code <strong className="text-[#D9923B]">SWEETWELCOME</strong> at checkout.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-[#2A1208] border border-[#6B3B24] rounded-full text-white placeholder-[#A88878] text-xs focus:outline-hidden focus:border-[#D9923B]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              {newsletterError && <p className="text-[11px] text-[#FC8181]">{newsletterError}</p>}
            </div>

          </div>

        </div>

        {/* Bottom Strip: Navigation & Legal */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#FDE7CF]">
          
          <div className="flex items-center gap-3">
            <span className="font-chunky text-xl font-bold tracking-tight text-white">CREMELLO</span>
            <span className="text-[#6B3B24]">|</span>
            <span className="text-[#D9923B] font-semibold">GELATO · FOOD · GOOD VIBES</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <button onClick={() => onNavigateSection('hero')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <button onClick={() => onNavigateSection('collection')} className="hover:text-white transition-colors cursor-pointer">Our Collection</button>
            <button onClick={() => onNavigateSection('bestsellers')} className="hover:text-white transition-colors cursor-pointer">Bestsellers</button>
            <button onClick={() => onNavigateSection('story')} className="hover:text-white transition-colors cursor-pointer">Our Story</button>
            <button onClick={() => onNavigateSection('experience')} className="hover:text-white transition-colors cursor-pointer">The Experience</button>
            <button onClick={() => onNavigateSection('visit')} className="hover:text-white transition-colors cursor-pointer">Locations & Hours</button>
          </div>

          <div>
            <p className="text-center md:text-right text-[#A88878]">
              © {new Date().getFullYear()} Cremello Gelateria & Patisserie Pvt. Ltd. All rights reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};

