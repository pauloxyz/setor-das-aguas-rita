import React from 'react';
import { OPPORTUNITIES_LIST, getWhatsAppUrl } from '../data/siteContent';
import { ArrowRight, Building2, Search } from 'lucide-react';

export const OpportunitiesSection: React.FC = () => {
  const hasProperties = OPPORTUNITIES_LIST.length > 0;

  return (
    <section id="oportunidades" className="py-16 sm:py-24 md:py-36 bg-[#F3EFE7] text-[#1C1C1A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-12 sm:mb-16 md:mb-20 pb-6 sm:pb-8 border-b border-charcoal/15">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#B96A43] uppercase">
                05 / PORTFÓLIO & DISPONIBILIDADES
              </span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#182421] uppercase break-words">
              OPORTUNIDADES
              <br />
              <span className="text-[#66796E]">NO SETOR DAS ÁGUAS</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-xs sm:text-sm text-[#1C1C1A]/70 font-light leading-relaxed">
              Mapeamento contínuo de unidades, projetos residenciais e terrenos com atendimento personalizado.
            </p>
          </div>
        </div>

        {/* State A: When properties are provided in the future */}
        {hasProperties ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {OPPORTUNITIES_LIST.map((property) => (
              <div
                key={property.id}
                className="group bg-white border border-charcoal/15 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {property.image && (
                    <div className="aspect-[16/10] overflow-hidden bg-sand-200">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover img-editorial"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-xs font-mono text-[#66796E] mb-2 uppercase">
                      <span>{property.type}</span>
                      <span>{property.status}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#182421] mb-2 break-words">
                      {property.title}
                    </h3>
                    <p className="text-xs text-[#1C1C1A]/70 mb-4 font-mono">
                      {property.neighborhood} · {property.area}
                    </p>
                    {property.price && (
                      <p className="text-base sm:text-lg font-bold text-[#B96A43]">
                        {property.price}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <a
                    href={getWhatsAppUrl(`Olá Rita, gostaria de saber mais sobre a oportunidade: ${property.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 p-3 sm:p-3.5 bg-[#182421] text-[#F3EFE7] text-xs font-bold uppercase tracking-architectural hover:bg-[#B96A43] transition-colors min-h-[48px]"
                  >
                    <span>CONSULTAR OPORTUNIDADE</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* State B: Transparent and elegant consultation container */
          <div className="border border-charcoal/20 bg-[#E8E2D5]/70 p-6 sm:p-10 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
            {/* Background Texture & Icon Accent */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-[#182421] text-[#F3EFE7]">
              <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-[#B96A43]" />
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-[#182421] mb-3 sm:mb-4 break-words">
              Consultar Disponibilidades Atuais
            </h3>

            <p className="text-sm sm:text-base md:text-lg text-[#1C1C1A]/80 max-w-2xl mx-auto font-light leading-relaxed mb-6 sm:mb-8">
              Entre em contato com Rita para conhecer as oportunidades que estiverem disponíveis na região.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppUrl('Olá, Rita. Gostaria de consultar as oportunidades atualmente disponíveis no Setor das Águas.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#182421] text-[#F3EFE7] text-xs font-bold tracking-architectural uppercase hover:bg-[#B96A43] transition-all duration-300 shadow-md min-h-[48px]"
              >
                <span>FALAR COM RITA NO WHATSAPP</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-charcoal/15 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-mono text-[#66796E]">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>Atendimento direto e sem intermediários · CRECI 15.838</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
