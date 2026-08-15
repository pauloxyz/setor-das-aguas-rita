import React from 'react';
import { INTEREST_PROFILES, getWhatsAppUrl } from '../data/siteContent';
import { ArrowRight, Home, TrendingUp, Hammer } from 'lucide-react';

export const InterestProfile: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'morar':
        return <Home className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'investir':
        return <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'construir':
        return <Hammer className="w-4 h-4 sm:w-5 sm:h-5" />;
      default:
        return <Home className="w-4 h-4 sm:w-5 sm:h-5" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 md:py-36 bg-[#182421] text-[#F3EFE7] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-[#B96A43]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 sm:w-96 h-80 sm:h-96 bg-[#66796E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-monumental text-[#B96A43] uppercase">
              04 / CAMINHOS DE INTERESSE
            </span>
            <div className="h-px flex-1 bg-[#F3EFE7]/15" />
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#F3EFE7] leading-tight mb-4 break-words">
            O que você procura
            <br />
            <span className="text-[#E8E2D5]/80">nesta região?</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#F3EFE7]/70 max-w-xl font-light leading-relaxed">
            Selecione o perfil do seu interesse para iniciar um atendimento direcionado com Rita Escobar e consultar a disponibilidade atual.
          </p>
        </div>

        {/* 3 Architectural Visual Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {INTEREST_PROFILES.map((profile, index) => (
            <div
              key={profile.id}
              className="group flex flex-col justify-between p-6 sm:p-8 md:p-10 bg-[#22312D] border border-[#F3EFE7]/15 hover:border-[#B96A43] transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-bl from-[#B96A43]/20 to-transparent pointer-events-none" />

              <div>
                {/* Profile Header */}
                <div className="flex items-center justify-between mb-6 sm:mb-8 pb-3 sm:pb-4 border-b border-[#F3EFE7]/15">
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#B96A43] uppercase tracking-architectural">
                    {getIcon(profile.id)}
                    <span>0{index + 1} / {profile.tag}</span>
                  </div>
                </div>

                {/* Profile Title */}
                <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#F3EFE7] mb-2 sm:mb-3 group-hover:text-[#B96A43] transition-colors break-words">
                  {profile.title}
                </h3>

                <p className="text-[11px] sm:text-xs font-mono text-[#E8E2D5]/80 mb-4 sm:mb-6 uppercase tracking-wider">
                  {profile.subtitle}
                </p>

                {/* Profile Body */}
                <p className="text-xs sm:text-sm text-[#F3EFE7]/80 leading-relaxed mb-6 sm:mb-8">
                  {profile.description}
                </p>

                {/* Bullets / Highlights */}
                <ul className="space-y-2 sm:space-y-2.5 mb-8 sm:mb-10 pt-4 border-t border-[#F3EFE7]/10">
                  {profile.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#F3EFE7]/70 font-light">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#B96A43] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct CTA */}
              <div>
                <a
                  href={getWhatsAppUrl(profile.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between p-3.5 sm:p-4 bg-[#F3EFE7] text-[#182421] text-xs font-bold tracking-architectural uppercase hover:bg-[#B96A43] hover:text-white transition-all duration-300 min-h-[48px] touch-manipulation"
                >
                  <span>CONVERSAR COM RITA</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Clarification Note */}
        <div className="mt-8 sm:mt-12 text-center text-[11px] sm:text-xs font-mono text-[#F3EFE7]/50 max-w-2xl mx-auto leading-relaxed">
          * A consulta direta via WhatsApp permite verificar inventário atual, tipologias e condições comerciais específicas apresentadas pela corretora.
        </div>
      </div>
    </section>
  );
};
