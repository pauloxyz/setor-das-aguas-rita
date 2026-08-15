import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EditorialIntro } from './components/EditorialIntro';
import { InfrastructureSection } from './components/InfrastructureSection';
import { UrbanGallery } from './components/UrbanGallery';
import { InterestProfile } from './components/InterestProfile';
import { ManifestoSection } from './components/ManifestoSection';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { LocationSection } from './components/LocationSection';
import { BrokerSection } from './components/BrokerSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ConceptualBadge } from './components/ConceptualBadge';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F3EFE7] text-[#1C1C1A] flex flex-col antialiased selection:bg-[#B96A43] selection:text-white">
      {/* Header Minimalista de Navegação */}
      <Header />

      {/* Conteúdo Principal da Campanha */}
      <main className="flex-1">
        {/* Hero Cinematográfico do Setor das Águas */}
        <Hero />

        {/* 01 / Transição Editorial — Barreiras */}
        <EditorialIntro />

        {/* 02 / Infraestrutura Urbana — Parque das Águas */}
        <InfrastructureSection />

        {/* 03 / Grande Galeria Mosaic */}
        <UrbanGallery />

        {/* 04 / Perfil de Interesse — Morar / Investir / Construir */}
        <InterestProfile />

        {/* 05 / Manifesto de Comunicação de Alto Impacto */}
        <ManifestoSection />

        {/* 06 / Portfólio de Oportunidades no Setor das Águas */}
        <OpportunitiesSection />

        {/* 07 / Localização e Vetor Urbano */}
        <LocationSection />

        {/* 08 / Sobre a Corretora Rita Escobar (CRECI 15.838) */}
        <BrokerSection />

        {/* 09 / Fechamento Comercial & CTA Final WhatsApp */}
        <FinalCTA />
      </main>

      {/* Rodapé Institucional */}
      <Footer />

      {/* Selo Discreto de Prévia Conceitual */}
      <ConceptualBadge />
    </div>
  );
};

export default App;
