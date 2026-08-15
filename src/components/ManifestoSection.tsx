import React from 'react';

export const ManifestoSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 md:py-44 bg-[#121B19] text-[#F3EFE7] relative overflow-hidden border-t border-b border-[#F3EFE7]/10">
      {/* Background Architectural Accent Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-6 border-l border-r border-[#F3EFE7]">
          <div className="border-r border-[#F3EFE7]" />
          <div className="border-r border-[#F3EFE7]" />
          <div className="border-r border-[#F3EFE7]" />
          <div className="border-r border-[#F3EFE7]" />
          <div className="border-r border-[#F3EFE7]" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-12 relative z-10 text-center md:text-left">
        {/* Subtle Concept Tag */}
        <div className="mb-6 sm:mb-10 inline-flex items-center gap-3">
          <div className="w-6 sm:w-8 h-[2px] bg-[#B96A43]" />
          <span className="text-[10px] sm:text-xs font-mono tracking-monumental uppercase text-[#E8E2D5]/80">
            PROPÓSITO DE COMUNICAÇÃO
          </span>
        </div>

        {/* Monumental Headline (Safe scaling on small phones) */}
        <div className="space-y-4 sm:space-y-6">
          <p className="font-display font-extrabold text-2xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-[#F3EFE7] uppercase break-words">
            UM POST MOSTRA
            <br />
            <span className="text-[#B96A43]">UMA OPORTUNIDADE.</span>
          </p>

          <p className="font-display font-extrabold text-2xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-[#F3EFE7] uppercase break-words">
            UMA EXPERIÊNCIA
            <br />
            <span className="text-[#E8E2D5]">AJUDA A ENTENDÊ-LA.</span>
          </p>
        </div>

        {/* Small Editorial Complementary Text */}
        <div className="mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 border-t border-[#F3EFE7]/15 max-w-xl">
          <p className="text-xs sm:text-sm md:text-base text-[#F3EFE7]/70 font-light leading-relaxed">
            Uma página dedicada permite reunir contexto, imagens e informações antes do primeiro contato com a corretora.
          </p>
        </div>
      </div>
    </section>
  );
};
