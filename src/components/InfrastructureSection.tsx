import React from 'react';
import { INFRASTRUCTURE_ITEMS } from '../data/siteContent';
import { ShieldCheck, Info } from 'lucide-react';

export const InfrastructureSection: React.FC = () => {
  return (
    <section id="infraestrutura" className="py-16 sm:py-24 md:py-36 bg-[#E8E2D5] text-[#1C1C1A] border-t border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-16 mb-12 sm:mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#66796E] uppercase">
                02 / INFRAESTRUTURA URBANA
              </span>
              <div className="h-px flex-1 bg-charcoal/15" />
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#182421] leading-tight break-words">
              Planejamento
              <br />
              <span className="text-[#B96A43]">antes da construção.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <div className="p-4 sm:p-5 bg-[#F3EFE7] border border-charcoal/15 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-architectural text-[#182421]">
                <ShieldCheck className="w-4 h-4 text-[#B96A43] shrink-0" />
                <span>Primeiro Bairro Planejado de Barreiras</span>
              </div>
              <p className="text-xs text-[#1C1C1A]/80 leading-relaxed">
                As características abaixo referem-se à infraestrutura anunciada para o empreendimento <strong>Parque das Águas</strong>, projetada com padrões de engenharia e saneamento que estruturam a região.
              </p>
            </div>
          </div>
        </div>

        {/* Architectural Two-Column Layout: Visual + Editorial Line List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Visual Side with Engineering / Urbanism Asset */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group overflow-hidden border border-charcoal/20 bg-[#182421]">
              <img
                src="/images/urban_infra.jpg"
                alt="Infraestrutura viária planejada, iluminação LED e drenagem em Barreiras"
                className="w-full h-full object-cover aspect-[4/3] img-editorial"
              />
              <div className="p-3.5 sm:p-4 bg-[#182421] text-[#F3EFE7] flex items-center justify-between">
                <span className="text-xs font-mono tracking-architectural uppercase">
                  Engenharia e Obras
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-[#F3EFE7]/70">
                  Infraestrutura Subterrânea
                </span>
              </div>
            </div>

            <div className="mt-3.5 sm:mt-4 flex items-start gap-2 text-[11px] sm:text-xs text-[#1C1C1A]/65 font-mono">
              <Info className="w-3.5 h-3.5 mt-0.5 text-[#B96A43] shrink-0" />
              <span>
                Nota técnica: Dados de infraestrutura correspondentes às especificações divulgadas para o Parque das Águas.
              </span>
            </div>
          </div>

          {/* Architectural Line-List (Clean on mobile) */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 sm:space-y-8">
            {INFRASTRUCTURE_ITEMS.map((item) => (
              <div key={item.number} className="group">
                {/* Item Line Header */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 pb-2.5 sm:pb-3 border-b border-charcoal/25">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-mono font-bold text-base sm:text-lg md:text-xl text-[#B96A43]">
                      {item.number}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-wide text-[#182421] group-hover:text-[#B96A43] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-[#66796E] uppercase tracking-architectural pl-7 sm:pl-0">
                    {item.highlight}
                  </span>
                </div>

                {/* Item Body Description */}
                <div className="pt-2 sm:pt-3 pl-7 sm:pl-9">
                  <p className="text-xs sm:text-sm md:text-base text-[#1C1C1A]/80 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
