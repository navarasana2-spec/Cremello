import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/products';
import { Eye, X, ZoomIn, ArrowRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const tags = ['All', 'Pastries', 'Desserts', 'Cheesecakes', 'Café Life', 'Coffee', 'Craftsmanship'];

  const filteredItems = selectedTag === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.tag.toLowerCase() === selectedTag.toLowerCase());

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFFAF3] border-t border-[#E6D2BC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4B2414] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A8B4A]" />
              <span>Visual Diary</span>
              <span aria-hidden="true" className="text-[#D9923B]">·</span>
              <span>Italian Charm & Moments of Indulgence</span>
            </div>
            <h2 className="font-chunky text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4B2414] [text-wrap:balance]">
              The Cremello <span className="italic font-normal text-[#D9923B]">Gallery.</span>
            </h2>
            <p className="mt-3 text-base text-[#5C4033] max-w-xl">
              An editorial glimpse into our daily gelato churns, pastry artistry, bespoke packaging, and sun-drenched parlour corners.
            </p>
          </div>

          {/* Gallery Tag Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#4B2414] text-white shadow-xs'
                    : 'bg-[#FFF3E3] text-[#5C4033] hover:text-[#4B2414] border border-[#E6D2BC]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Curated Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 border border-[#E6D2BC] bg-[#FFF3E3] hover:border-[#D9923B]/60 ${
                index % 5 === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-square'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2238]/80 via-[#0B2238]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C08D38]">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#E7DAC4] mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-[#0B2238]/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#FDFBF7] rounded-3xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] sm:aspect-[16/9] w-full bg-[#FAF6EF]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-[#FDFBF7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#E7DAC4]">
                <div>
                  <span className="text-xs uppercase tracking-widest font-bold text-[#C08D38]">
                    {activePhoto.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0B2238] mt-1">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    {activePhoto.caption}
                  </p>
                </div>
                <button
                  onClick={() => setActivePhoto(null)}
                  className="px-5 py-2.5 text-xs font-semibold text-[#123456] border border-[#123456] rounded-full hover:bg-[#FAF6EF] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
