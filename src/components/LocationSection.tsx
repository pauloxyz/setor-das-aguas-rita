import React from 'react';
import { MapPin, Navigation, Compass } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 md:py-36 bg-[#E8E2D5] text-[#1C1C1A] border-t border-charcoal/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#66796E] uppercase">
            06 / LOCALIZAÇÃO & GEOGRAFIA
          </span>
          <div className="h-px flex-1 bg-charcoal/15" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Text Information Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#182421] uppercase leading-tight break-words">
              SETOR
              <br />
              DAS ÁGUAS
            </h2>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#B96A43] uppercase tracking-architectural">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Barreiras — Bahia</span>
            </div>

            <p className="text-sm sm:text-base text-[#1C1C1A]/80 font-light leading-relaxed">
              Inserido no eixo de expansão urbana e estruturação de Barreiras, o Setor das Águas conecta planejamento moderno, topografia natural e acesso às principais vias da cidade.
            </p>

            {/* Geographical Markers */}
            <div className="pt-4 sm:pt-6 border-t border-charcoal/20 space-y-3 sm:space-y-4 font-mono text-[11px] sm:text-xs text-[#1C1C1A]/80">
              <div className="flex items-center justify-between pb-2 border-b border-charcoal/10">
                <span className="text-[#66796E] uppercase">Município</span>
                <span className="font-bold text-[#182421]">Barreiras — BA</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-charcoal/10">
                <span className="text-[#66796E] uppercase">Região</span>
                <span className="font-bold text-[#182421]">Oeste Baiano</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-charcoal/10">
                <span className="text-[#66796E] uppercase">Vetor Urbano</span>
                <span className="font-bold text-[#182421]">Expansão Planejada</span>
              </div>
            </div>
          </div>

          {/* Stylized Architectural Map & Vector Grid Container */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#182421] border border-charcoal/25 overflow-hidden flex flex-col justify-between p-4 sm:p-6 md:p-8 text-[#F3EFE7]">
              {/* Architectural Vector Map Graphic */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
                  {/* Grid Lines */}
                  <defs>
                    <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F3EFE7" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#arch-grid)" />

                  {/* River Flow Curve */}
                  <path
                    d="M-50,220 C180,260 280,120 460,180 C600,230 720,150 850,200"
                    fill="none"
                    stroke="#66796E"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-50,220 C180,260 280,120 460,180 C600,230 720,150 850,200"
                    fill="none"
                    stroke="#F3EFE7"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Planned Masterplan Radial & Orthogonal Streets */}
                  <path d="M250,50 L550,450" stroke="#B96A43" strokeWidth="2.5" />
                  <path d="M200,380 L650,180" stroke="#B96A43" strokeWidth="2" />
                  <circle cx="430" cy="220" r="40" fill="none" stroke="#B96A43" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="430" cy="220" r="70" fill="none" stroke="#F3EFE7" strokeWidth="1" opacity="0.4" />
                </svg>
              </div>

              {/* Map UI Overlay */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 bg-black/40 backdrop-blur-md border border-[#F3EFE7]/20 text-[9px] sm:text-[10px] font-mono tracking-architectural uppercase">
                  <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B96A43]" />
                  <span>Cartografia Conceitual</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#F3EFE7]/60">
                  BARREIRAS / BA
                </span>
              </div>

              {/* Center Pin Highlight */}
              <div className="relative z-10 my-auto text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#B96A43] flex items-center justify-center text-white shadow-xl animate-bounce">
                    <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="mt-2 px-2.5 sm:px-3 py-1 bg-[#182421]/90 backdrop-blur-md border border-[#B96A43] text-[10px] sm:text-xs font-bold tracking-architectural uppercase">
                    SETOR DAS ÁGUAS
                  </div>
                </div>
              </div>

              {/* Map Footer Note */}
              <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#F3EFE7]/70 border-t border-[#F3EFE7]/15 pt-2 sm:pt-3">
                <span>Vetor de Crescimento</span>
                <span>Barreiras — BA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
