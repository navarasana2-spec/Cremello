import React from 'react';
import { Heart, Sparkles, Award, ChefHat } from 'lucide-react';
import { CREMELLO_MEDIA } from '../assets/media';

export const OurStory: React.FC = () => {
  return (
    <section id="story" className="py-20 lg:py-28 bg-[#FFFAF3] border-y border-[#E6D2BC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B4A]" />
            <span>Philosophy & Origin</span>
            <span aria-hidden="true" className="text-[#D9923B]">·</span>
            <span>Italian Soul & Modern Bakes</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
            Made for the Love of <span className="italic font-normal text-[#D9923B]">Something Sweet.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5C4033] leading-relaxed">
            Cremello was born out of a simple obsession: that dessert should never be an afterthought,
            but a curated experience that pairs slow Italian confectionery craft with joyful, modern café energy.
          </p>
        </div>

        {/* Editorial Story Layout: Two-Column Narrative & Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with craftsmanship overlay */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3] bg-[#FDE7CF]">
              <img
                src={CREMELLO_MEDIA.storyPastryCraft}
                alt="Artisanal patisserie chef delicately applying gold leaf to mirror-glazed chocolate entremet in sunlit atelier"
                className="w-full h-full object-cover transform hover:scale-103 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/75 via-transparent to-transparent pointer-events-none" />
              
              {/* Caption pill */}
              <div className="absolute bottom-5 left-5 right-5 text-white text-xs">
                <span className="font-bold tracking-wider uppercase text-[10px] text-[#D9923B]">Master Craftsman Counter</span>
                <p className="font-display text-sm font-semibold mt-0.5 text-[#FFF3E3]">Every layer balanced to the millimetre, every batch churned with love.</p>
              </div>
            </div>

            {/* Accent Floating Number Box */}
            <div className="hidden sm:block absolute -top-6 -right-6 bg-[#4B2414] text-[#FFF3E3] p-5 rounded-2xl shadow-xl max-w-[210px] border border-[#D9923B]/30">
              <p className="text-[10px] uppercase tracking-wider text-[#D9923B] font-bold">Lamination Cycle</p>
              <p className="font-chunky text-3xl font-bold mt-1 text-white">72 Hours</p>
              <p className="text-[11px] text-[#FDE7CF] mt-1 leading-snug">Slow cold fermentation for maximum butter bloom, aroma, and lightness.</p>
            </div>
          </div>

          {/* Right Column: Three Story Chapters */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-chunky text-2xl font-bold text-[#D9923B]">01</span>
                <h3 className="font-chunky text-xl sm:text-2xl font-bold text-[#4B2414]">
                  Italian Gelateria Charm, Modern Pulse
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed pl-9">
                We draw inspiration from classic Italian gelaterias and European pastry ateliers—pozzetti wells kept at the ideal velvety temperature,
                flaky morning laminations, and rich espresso crema—reimagined with a playful, vibrant aesthetic.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-chunky text-2xl font-bold text-[#7A8B4A]">02</span>
                <h3 className="font-chunky text-xl sm:text-2xl font-bold text-[#4B2414]">
                  Ingredients Without Compromise
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed pl-9">
                Pure Normandy AOP butter, Bronte DOP Sicilian pistachios, single-origin Valrhona 70% chocolate, and vanilla pods
                harvested in Madagascar. No artificial stabilizers, no palm oil, no shortcuts—ever.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-chunky text-2xl font-bold text-[#E78DA6]">03</span>
                <h3 className="font-chunky text-xl sm:text-2xl font-bold text-[#4B2414]">
                  A Sanctuary for Celebration
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#5C4033] leading-relaxed pl-9">
                Whether celebrating a milestone with our signature multi-layer cakes, catching up over warm pain au chocolat,
                or savoring a late-night affogato, Cremello is created to make every moment feel special.
              </p>
            </div>

            {/* Signature Quote */}
            <div className="pt-4 border-t border-[#E6D2BC] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#4B2414] text-[#D9923B] flex items-center justify-center font-chunky text-xl font-bold shrink-0 shadow-xs">
                C
              </div>
              <div>
                <p className="font-display italic text-base text-[#4B2414]">
                  "Life is too short for ordinary cake. Treat sweetness as an art form."
                </p>
                <p className="text-xs text-[#7A8B4A] mt-0.5 uppercase tracking-wider font-bold">
                  The Cremello Atelier Collective
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

