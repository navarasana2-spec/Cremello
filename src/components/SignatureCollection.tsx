import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { ProductCategory } from '../types';

interface SignatureCollectionProps {
  onSelectCategory: (categoryId: ProductCategory) => void;
}

export const SignatureCollection: React.FC<SignatureCollectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="collection" className="py-20 lg:py-28 bg-[#FFF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E78DA6]" />
              <span>Curated Creations</span>
              <span aria-hidden="true" className="text-[#D9923B]">·</span>
              <span>8 Artisanal Houses</span>
            </div>
            <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
              Our Signature <span className="italic font-normal text-[#D9923B]">Collection.</span>
            </h2>
            <p className="mt-3 text-base text-[#5C4033]">
              From creamy churned Italian gelatos and crisp morning croissants to showstopping celebration cakes and specialty roasts, 
              explore our dedicated culinary houses crafted with passion.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => onSelectCategory('all')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#4B2414] hover:text-[#D9923B] border-b-2 border-[#D9923B] pb-1 transition-all cursor-pointer group"
            >
              <span>View All Delicacies</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#D9923B]" />
            </button>
          </div>
        </div>

        {/* 8 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="group relative bg-[#FFFAF3] rounded-3xl overflow-hidden border border-[#E6D2BC] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5 hover:border-[#D9923B]/60"
            >
              {/* Category Imagery */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FDE7CF]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle scrim for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2414]/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Badge */}
                {cat.badge && (
                  <div className="absolute top-3 left-3 bg-[#4B2414]/90 backdrop-blur-xs text-[#FFF3E3] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs border border-[#D9923B]/30">
                    {cat.badge}
                  </div>
                )}

                {/* Index tag */}
                <span className="absolute top-3 right-3 text-[#FFF3E3] text-xs font-mono font-bold drop-shadow-sm">
                  0{idx + 1}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-chunky text-xl font-bold text-[#4B2414] group-hover:text-[#D9923B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs font-bold text-[#D9923B] mt-1 tracking-wide">
                    {cat.tagline}
                  </p>
                  <p className="text-xs text-[#6B5142] mt-2.5 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                {/* Action button */}
                <button
                  onClick={() => onSelectCategory(cat.id)}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-[#E6D2BC] text-xs font-bold text-[#4B2414] group-hover:text-[#D9923B] transition-colors cursor-pointer"
                  aria-label={`Explore ${cat.name}`}
                >
                  <span className="tracking-wide">Explore Category</span>
                  <div className="w-8 h-8 rounded-full bg-[#FFF3E3] group-hover:bg-[#D9923B] group-hover:text-white text-[#4B2414] flex items-center justify-center transition-all border border-[#E6D2BC] group-hover:border-[#D9923B]">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

