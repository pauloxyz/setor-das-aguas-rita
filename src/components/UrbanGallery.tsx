import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteContent';
import { GalleryItem } from '../types';
import { LightboxModal } from './LightboxModal';
import { Maximize2 } from 'lucide-react';

export const UrbanGallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="py-16 sm:py-24 md:py-36 bg-[#F3EFE7] text-[#1C1C1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Marker */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#B96A43] uppercase">
            03 / PAISAGEM & ATMOSFERA
          </span>
          <div className="h-px flex-1 bg-charcoal/15" />
        </div>

        {/* Editorial Statement / Poetic Quote (Scaled for mobile reading) */}
        <div className="max-w-3xl mb-12 sm:mb-16 md:mb-20">
          <p className="font-serif-accent italic text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#182421] leading-tight break-words">
            “A cidade também é uma escolha de estilo de vida.”
          </p>
          <div className="mt-3.5 sm:mt-4 flex items-center gap-3">
            <div className="w-8 sm:w-12 h-px bg-[#B96A43]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-architectural text-[#66796E]">
              Perspectivas da Região e Convivência
            </span>
          </div>
        </div>

        {/* Asymmetrical Mosaic Photo Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`${item.span} group cursor-pointer relative overflow-hidden bg-[#182421] border border-charcoal/15`}
            >
              <div className={`w-full ${item.aspect} overflow-hidden`}>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center img-editorial"
                />
              </div>

              {/* Hover Overlay with Metadata (Desktop) */}
              <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-[#182421]/90 via-[#182421]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-col justify-between p-6 text-[#F3EFE7]">
                <div className="flex justify-end">
                  <div className="p-2 bg-[#182421]/80 backdrop-blur-md text-[#F3EFE7] border border-[#F3EFE7]/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-architectural text-[#B96A43] block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-display text-lg font-bold text-[#F3EFE7]">
                    {item.title}
                  </h4>
                </div>
              </div>

              {/* Static Mobile Caption Bar */}
              <div className="p-3.5 sm:p-4 bg-[#F3EFE7] border-t border-charcoal/10 flex items-center justify-between">
                <span className="font-display font-semibold text-xs text-[#182421]">
                  {item.title}
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#66796E] uppercase tracking-architectural">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        items={GALLERY_ITEMS}
        onClose={() => setSelectedItem(null)}
        onSelect={(item) => setSelectedItem(item)}
      />
    </section>
  );
};
