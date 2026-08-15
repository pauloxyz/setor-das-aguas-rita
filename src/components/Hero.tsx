import React from 'react';
import { BROKER_INFO, getWhatsAppUrl } from '../data/siteContent';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] sm:min-h-screen flex items-end justify-start bg-[#182421] text-[#F3EFE7] overflow-hidden">
      {/* Background Cinematic Image with Architectural Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_urbanism.jpg"
          alt="Vista panorâmica da expansão urbana e paisagismo no Setor das Águas em Barreiras"
          className="w-full h-full object-cover object-center transform scale-105 animate-pulse duration-[10000ms]"
        />
        {/* Multilayer Architectural Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#182421] via-[#182421]/65 to-[#182421]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182421]/90 via-[#182421]/50 to-transparent" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-28 sm:pt-32 pb-12 sm:pb-16 md:pb-24">
        {/* Top Tag & Broker Context */}
        <div className="mb-4 sm:mb-6 md:mb-8 flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F3EFE7]/15 backdrop-blur-md border border-[#F3EFE7]/20 text-[10px] sm:text-[11px] font-mono tracking-architectural uppercase text-[#F3EFE7]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B96A43]" />
            {BROKER_INFO.name} · {BROKER_INFO.title}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#F3EFE7]/75 font-mono">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B96A43]" />
            CRECI {BROKER_INFO.creci}
          </span>
        </div>

        {/* Monumental Headline (Fluently scaled for 320px to 1440px) */}
        <div className="max-w-4xl">
          <h1 className="font-display font-extrabold text-[2.65rem] sm:text-6xl md:text-8xl lg:text-9xl leading-[0.92] tracking-tight text-[#F3EFE7] uppercase mb-4 break-words">
            SETOR
            <br />
            <span className="text-[#F3EFE7]/90">DAS ÁGUAS</span>
          </h1>

          {/* Region Sub-header */}
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="h-[2px] w-6 sm:w-8 bg-[#B96A43]" />
            <p className="text-xs sm:text-sm md:text-base font-mono uppercase tracking-architectural text-[#E8E2D5]">
              Barreiras — BA
            </p>
          </div>

          {/* Subheadline (Responsible & Objective) */}
          <p className="text-sm sm:text-base md:text-xl text-[#F3EFE7]/90 max-w-2xl font-light leading-relaxed mb-8 sm:mb-10">
            Conheça uma das regiões que vêm ganhando destaque no desenvolvimento urbano de Barreiras.
          </p>

          {/* Dual CTAs (Full width on mobile with safe touch targets) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#regiao"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#F3EFE7] text-[#182421] text-xs md:text-sm font-bold tracking-architectural uppercase hover:bg-[#B96A43] hover:text-white transition-all duration-300 shadow-lg min-h-[48px]"
            >
              <span>CONHECER A REGIÃO</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#182421]/80 backdrop-blur-md border border-[#F3EFE7]/30 text-[#F3EFE7] text-xs md:text-sm font-bold tracking-architectural uppercase hover:bg-[#B96A43] hover:border-[#B96A43] transition-all duration-300 min-h-[48px]"
            >
              <span>FALAR COM RITA</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Metadata Indicators */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-[#F3EFE7]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono text-[#F3EFE7]/70">
          <div>PRÉVIA CONCEITUAL · APRESENTAÇÃO INDEPENDENTE</div>
          <div>BARREIRAS, OESTE DA BAHIA</div>
        </div>
      </div>
    </section>
  );
};
