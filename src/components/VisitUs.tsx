import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink, Calendar, Check } from 'lucide-react';
import { STORE_LOCATIONS } from '../data/products';
import { InteractiveStoreMap } from './InteractiveStoreMap';

interface VisitUsProps {
  onReserveTable: () => void;
}

export const VisitUs: React.FC<VisitUsProps> = ({ onReserveTable }) => {
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
  const location = STORE_LOCATIONS[activeLocationIndex];

  return (
    <section id="visit" className="py-20 lg:py-28 bg-[#FFF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B4A]" />
            <span>Parlour & Atelier</span>
            <span aria-hidden="true" className="text-[#D9923B]">·</span>
            <span>Welcome Home</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
            Come Visit Us at <span className="italic font-normal text-[#D9923B]">Cremello.</span>
          </h2>
          <p className="mt-3 text-base text-[#5C4033]">
            Step into our warm parlour for freshly churned Italian gelato, specialty espresso, warm croissants straight from the deck oven, and an afternoon of sweet celebration.
          </p>

          {/* Location Switcher */}
          <div className="inline-flex p-1 bg-[#FDE7CF] rounded-full mt-8 border border-[#E6D2BC]">
            {STORE_LOCATIONS.map((loc, idx) => (
              <button
                key={loc.name}
                onClick={() => setActiveLocationIndex(idx)}
                className={`px-5 py-2 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  activeLocationIndex === idx
                    ? 'bg-[#4B2414] text-white shadow-xs'
                    : 'text-[#5C4033] hover:text-[#4B2414]'
                }`}
              >
                {loc.area}
              </button>
            ))}
          </div>
        </div>

        {/* Location Details & Interactive Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Location Info Card */}
          <div className="lg:col-span-5 bg-[#FFFAF3] rounded-3xl p-8 sm:p-10 border border-[#E6D2BC] shadow-xs flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D9923B] block mb-1">
                  Parlour Showcase
                </span>
                <h3 className="font-chunky text-2xl font-bold text-[#4B2414]">
                  {location.name}
                </h3>
                <p className="text-xs text-[#6B5142] mt-1">
                  {location.seating}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3E3] text-[#4B2414] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                  <MapPin className="w-4 h-4 text-[#D9923B]" />
                </div>
                <div>
                  <p className="font-bold text-[#4B2414] text-xs uppercase tracking-wider">Store Address</p>
                  <p className="text-xs text-[#5C4033] mt-0.5 leading-relaxed">{location.address}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3E3] text-[#4B2414] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                  <Clock className="w-4 h-4 text-[#D9923B]" />
                </div>
                <div>
                  <p className="font-bold text-[#4B2414] text-xs uppercase tracking-wider">Opening Hours</p>
                  <p className="text-xs text-[#5C4033] mt-0.5 leading-relaxed">{location.hours}</p>
                  <p className="text-[11px] text-[#7A8B4A] font-bold mt-0.5">Fresh gelato & morning bakes ready at 8:30 AM</p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start gap-3.5 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3E3] text-[#4B2414] flex items-center justify-center shrink-0 border border-[#E6D2BC]">
                  <Phone className="w-4 h-4 text-[#D9923B]" />
                </div>
                <div>
                  <p className="font-bold text-[#4B2414] text-xs uppercase tracking-wider">Reservations & Queries</p>
                  <p className="text-xs text-[#5C4033] mt-0.5 leading-relaxed tabular-nums font-semibold">{location.phone}</p>
                  <p className="text-xs text-[#6B5142] mt-0.5">{location.email}</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 border-t border-[#E6D2BC] flex flex-col sm:flex-row gap-3">
              <a
                href={`https://maps.google.com/?q=${location.googleMapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#D9923B] hover:bg-[#C57E28] rounded-full transition-colors shadow-xs amber-glow-sm"
              >
                <Navigation className="w-3.5 h-3.5 text-[#FFF3E3]" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={onReserveTable}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-[#4B2414] bg-[#FFF3E3] hover:bg-[#FDE7CF] border border-[#E6D2BC] rounded-full transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D9923B]" />
                <span>Book a Table</span>
              </button>
            </div>
          </div>

          {/* Right Column: Stylized Interactive SVG Map */}
          <div className="lg:col-span-7 flex flex-col min-h-[460px]">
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

