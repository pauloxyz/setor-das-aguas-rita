import React from 'react';
import { BROKER_INFO, getWhatsAppUrl } from '../data/siteContent';
import { Phone, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';

export const BrokerSection: React.FC = () => {
  return (
    <section id="rita" className="py-16 sm:py-24 md:py-36 bg-[#F3EFE7] text-[#1C1C1A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8 sm:mb-12">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#B96A43] uppercase">
            07 / CORRETORA RESPONSÁVEL
          </span>
          <div className="h-px flex-1 bg-charcoal/15" />
        </div>

        {/* Broker Architectural Presentation Card */}
        <div className="bg-[#182421] text-[#F3EFE7] border border-charcoal/20 p-6 sm:p-10 md:p-16 relative overflow-hidden">
          {/* Subtle Background Monogram Watermark */}
          <div className="absolute -right-8 -bottom-12 sm:-right-12 sm:-bottom-16 text-[120px] sm:text-[180px] font-display font-black text-[#F3EFE7]/5 select-none pointer-events-none">
            RE
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
            {/* Identity Column / Monogram & Credentials */}
            <div className="lg:col-span-5 flex flex-col items-start space-y-4 sm:space-y-6">
              {/* Monogram Seal */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#22312D] border border-[#B96A43]/40 flex flex-col items-center justify-center p-3 sm:p-4 shadow-lg">
                <span className="font-display font-black text-xl sm:text-2xl tracking-tight text-[#F3EFE7]">
                  RE
                </span>
                <span className="text-[8px] sm:text-[9px] font-mono text-[#B96A43] tracking-architectural uppercase mt-1">
                  CRECI 15.838
                </span>
              </div>

              <div>
                <span className="text-[10px] sm:text-xs font-mono text-[#B96A43] tracking-architectural uppercase block mb-1">
                  INTERMEDIAÇÃO IMOBILIÁRIA
                </span>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#F3EFE7] tracking-tight break-words">
                  Rita Escobar
                </h3>
                <p className="text-xs sm:text-sm font-mono text-[#E8E2D5]/80 mt-1">
                  Corretora de Imóveis · CRECI {BROKER_INFO.creci}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#F3EFE7]/70">
                <MapPin className="w-3.5 h-3.5 text-[#B96A43] shrink-0" />
                <span>Barreiras — BA</span>
              </div>
            </div>

            {/* Information & Contact Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 lg:border-l lg:border-[#F3EFE7]/15 lg:pl-12">
              {/* Neutral & Objective Description */}
              <p className="text-base sm:text-lg md:text-xl text-[#F3EFE7]/90 font-light leading-relaxed">
                “{BROKER_INFO.bio}”
              </p>

              {/* Direct Credentials Data */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-[#F3EFE7]/15">
                <div className="space-y-1">
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#66796E] uppercase tracking-architectural block">
                    Registro Profissional
                  </span>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F3EFE7]">
                    <ShieldCheck className="w-4 h-4 text-[#B96A43] shrink-0" />
                    <span>CRECI/BA 15.838</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#66796E] uppercase tracking-architectural block">
                    Telefone de Contato
                  </span>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F3EFE7]">
                    <Phone className="w-4 h-4 text-[#B96A43] shrink-0" />
                    <span>{BROKER_INFO.phone}</span>
                  </div>
                </div>
              </div>

              {/* Direct Action */}
              <div className="pt-2 sm:pt-4">
                <a
                  href={getWhatsAppUrl('Olá, Rita. Vi sua apresentação sobre o Setor das Águas e gostaria de conversar com você.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#B96A43] text-white text-xs font-bold tracking-architectural uppercase hover:bg-[#A15732] transition-all duration-300 shadow-md min-h-[48px]"
                >
                  <span>FALAR DIRETAMENTE COM RITA</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
