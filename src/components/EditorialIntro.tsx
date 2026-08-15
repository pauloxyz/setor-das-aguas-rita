import React from 'react';
import { Compass, Layers } from 'lucide-react';

export const EditorialIntro: React.FC = () => {
  return (
    <section id="regiao" className="relative py-16 sm:py-24 md:py-36 bg-[#F3EFE7] text-[#1C1C1A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#B96A43] uppercase">
            01 / BARREIRAS
          </span>
          <div className="h-px flex-1 bg-charcoal/15 max-w-xs" />
        </div>

        {/* Editorial Layout: Asymmetric Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Main Monumental Headline Column */}
          <div className="lg:col-span-7">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-[#182421] break-words">
              Uma nova forma
              <br />
              de olhar para onde
              <br />
              <span className="font-serif-accent italic font-normal text-[#B96A43]">
                a cidade cresce.
              </span>
            </h2>
          </div>

          {/* Contextual Editorial Text & Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between pt-2">
            <div className="space-y-4 sm:space-y-6">
              <p className="text-base sm:text-lg md:text-xl text-[#1C1C1A]/90 font-light leading-relaxed">
                O Setor das Águas reúne projetos e oportunidades dentro de uma região planejada de expansão urbana de Barreiras.
              </p>
              <p className="text-xs sm:text-sm md:text-base text-[#1C1C1A]/70 leading-relaxed">
                A região integra planejamento viário, diretrizes de infraestrutura e áreas destinadas ao convívio e à preservação ambiental, proporcionando uma leitura estruturada do desenvolvimento da cidade.
              </p>
            </div>

            {/* Architectural Highlights / Region Attributes */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-charcoal/15 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="p-3.5 sm:p-0 bg-white/40 sm:bg-transparent border border-charcoal/10 sm:border-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#66796E] uppercase tracking-architectural mb-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Vetor</span>
                </div>
                <p className="text-sm font-semibold text-[#182421]">
                  Expansão Planejada
                </p>
              </div>

              <div className="p-3.5 sm:p-0 bg-white/40 sm:bg-transparent border border-charcoal/10 sm:border-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#66796E] uppercase tracking-architectural mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Integração</span>
                </div>
                <p className="text-sm font-semibold text-[#182421]">
                  Natureza & Urbanismo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
