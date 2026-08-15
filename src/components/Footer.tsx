import React from 'react';
import { BROKER_INFO, getWhatsAppUrl } from '../data/siteContent';
import { Shield, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121B19] text-[#F3EFE7] border-t border-[#F3EFE7]/10 pt-12 sm:pt-16 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-[#F3EFE7]/10">
          {/* Brand & Broker Column */}
          <div className="md:col-span-5 space-y-3 sm:space-y-4">
            <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-wider text-[#F3EFE7]">
              {BROKER_INFO.name.toUpperCase()}
            </h3>
            <p className="text-xs font-mono text-[#66796E] uppercase tracking-architectural">
              {BROKER_INFO.title} · CRECI {BROKER_INFO.creci}
            </p>
            <p className="text-xs sm:text-sm text-[#F3EFE7]/70 max-w-sm font-light leading-relaxed">
              Intermediação imobiliária em Barreiras e região oeste da Bahia com transparência, segurança jurídica e atendimento personalizado.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-architectural text-[#B96A43] block">
              Navegação
            </span>
            <ul className="space-y-2 text-xs font-medium text-[#F3EFE7]/80">
              <li>
                <a href="#regiao" className="hover:text-[#B96A43] transition-colors">
                  Região & Expansão
                </a>
              </li>
              <li>
                <a href="#infraestrutura" className="hover:text-[#B96A43] transition-colors">
                  Infraestrutura do Parque das Águas
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#B96A43] transition-colors">
                  Galeria Visual
                </a>
              </li>
              <li>
                <a href="#oportunidades" className="hover:text-[#B96A43] transition-colors">
                  Oportunidades Disponíveis
                </a>
              </li>
              <li>
                <a href="#rita" className="hover:text-[#B96A43] transition-colors">
                  Sobre Rita Escobar
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-architectural text-[#B96A43] block">
              Atendimento Direto
            </span>
            <p className="text-sm text-[#F3EFE7] font-bold">
              {BROKER_INFO.phone}
            </p>
            <p className="text-xs text-[#F3EFE7]/60 font-mono">
              Barreiras — Bahia
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-mono text-[#B96A43] hover:underline"
              >
                Iniciar conversa no WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Conceptual Notice */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 text-xs text-[#F3EFE7]/50 font-mono">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-[#E8E2D5]/70">
              <Shield className="w-3.5 h-3.5 text-[#B96A43] shrink-0" />
              <span className="font-bold uppercase tracking-wider text-[10px] sm:text-xs">
                PRÉVIA CONCEITUAL · APRESENTAÇÃO INDEPENDENTE
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] leading-relaxed text-[#F3EFE7]/40">
              Esta página é uma prévia conceitual e apresentação independente elaborada para demonstrar a contextualização imobiliária e o atendimento da corretora Rita Escobar (CRECI 15.838). Não se trata do canal ou site institucional de nenhum empreendimento específico.
            </p>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-mono text-[#F3EFE7]/70 hover:text-[#B96A43] transition-colors self-end sm:self-auto py-2"
            aria-label="Voltar ao topo"
          >
            <span>TOPO</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
