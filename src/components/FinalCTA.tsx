import React from 'react';
import { BROKER_INFO, getWhatsAppUrl } from '../data/siteContent';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section id="contato" className="py-20 sm:py-28 md:py-40 bg-[#182421] text-[#F3EFE7] relative overflow-hidden border-t border-[#F3EFE7]/10">
      {/* Subtle Background Lighting Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#B96A43]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-12 text-center relative z-10">
        {/* Contact Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 bg-[#F3EFE7]/10 border border-[#F3EFE7]/15 text-[10px] sm:text-[11px] font-mono tracking-architectural uppercase text-[#E8E2D5] mb-6 sm:mb-8">
          <MessageSquare className="w-3.5 h-3.5 text-[#B96A43]" />
          <span>CANAL DIRETO VIA WHATSAPP</span>
        </div>

        {/* Monumental Close Headline */}
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#F3EFE7] leading-tight mb-4 sm:mb-6 break-words">
          Quer conhecer as oportunidades
          <br />
          <span className="text-[#B96A43]">do Setor das Águas?</span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-lg md:text-xl text-[#F3EFE7]/80 font-light leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
          Converse diretamente com Rita para informações sobre imóveis e projetos que estiverem disponíveis na região.
        </p>

        {/* Primary Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-[#B96A43] text-white text-xs md:text-sm font-bold tracking-architectural uppercase hover:bg-[#A15732] transition-all duration-300 shadow-xl group min-h-[52px]"
          >
            <span>FALAR COM RITA</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>

        {/* Direct Phone Indicator */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-xs font-mono text-[#F3EFE7]/60">
          <Phone className="w-3.5 h-3.5 text-[#66796E] shrink-0" />
          <span className="break-all">{BROKER_INFO.phone} · Atendimento em Barreiras e Região</span>
        </div>
      </div>
    </section>
  );
};
