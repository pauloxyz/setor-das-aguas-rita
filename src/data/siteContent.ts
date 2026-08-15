import { BrokerInfo, InfrastructureItem, GalleryItem, InterestProfileOption, OpportunityProperty } from '../types';

export const BROKER_INFO: BrokerInfo = {
  name: 'Rita Escobar',
  title: 'Corretora de Imóveis',
  creci: '15.838',
  region: 'Barreiras — BA',
  phone: '(77) 99855-5721',
  phoneRaw: '5577998555721',
  bio: 'Atuação na intermediação de compra, venda e locação de imóveis em Barreiras e região.',
};

export const getWhatsAppUrl = (customMessage?: string) => {
  const base = `https://wa.me/${BROKER_INFO.phoneRaw}`;
  const defaultText = 'Olá, Rita. Vi a apresentação sobre o Setor das Águas e gostaria de conhecer as oportunidades disponíveis na região.';
  const message = customMessage || defaultText;
  return `${base}?text=${encodeURIComponent(message)}`;
};

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  {
    number: '01',
    title: 'PAVIMENTAÇÃO',
    description: 'Vias planejadas para circulação estruturada, dimensionadas com guias e calçadas integradas ao traçado urbano.',
    highlight: 'Vias urbanizadas e dimensionadas',
  },
  {
    number: '02',
    title: 'DRENAGEM PLUVIAL',
    description: 'Sistema completo de escoamento e captação de águas pluviais, projetado antes da ocupação do solo.',
    highlight: 'Engenharia de preservação e segurança hídrica',
  },
  {
    number: '03',
    title: 'ÁGUA E ESGOTO',
    description: 'Rede de distribuição de água tratada e coleta sanitária estruturada conforme as diretrizes do projeto.',
    highlight: 'Saneamento básico subterrâneo completo',
  },
  {
    number: '04',
    title: 'ILUMINAÇÃO EM LED',
    description: 'Infraestrutura de iluminação pública moderna com tecnologia LED, proporcionando eficiência e visibilidade noturna.',
    highlight: 'Eficiência energética e segurança pública',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'urbanismo-masterplan',
    src: '/images/hero_urbanism.jpg',
    alt: 'Vista aérea do traçado urbano planejado e áreas verdes em Barreiras',
    title: 'Traçado Urbano & Expansão',
    category: 'Urbanismo',
    span: 'col-span-12 md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'infraestrutura-vias',
    src: '/images/urban_infra.jpg',
    alt: 'Vias pavimentadas, iluminação em LED e calçadas com paisagismo',
    title: 'Infraestrutura & Mobilidade',
    category: 'Engenharia',
    span: 'col-span-12 md:col-span-5',
    aspect: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'parque-lifestyle',
    src: '/images/living_park.jpg',
    alt: 'Parque linear, espelho d água e caminhos para caminhada integrados à natureza',
    title: 'Parque Linear & Áreas de Convivência',
    category: 'Lifestyle',
    span: 'col-span-12 md:col-span-5',
    aspect: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'arquitetura-contemporanea',
    src: '/images/modern_residence.jpg',
    alt: 'Arquitetura residencial contemporânea com elementos naturais e amplos lotes',
    title: 'Projetos Residenciais Contemporâneos',
    category: 'Arquitetura',
    span: 'col-span-12 md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
];

export const INTEREST_PROFILES: InterestProfileOption[] = [
  {
    id: 'morar',
    title: 'MORAR',
    subtitle: 'Qualidade de vida e tranquilidade',
    description: 'Conhecer opções residenciais, projetos e tipologias disponíveis para quem busca viver em uma região planejada.',
    tag: 'Residencial',
    whatsappMessage: 'Olá, Rita. Tenho interesse em opções residenciais para MORAR no Setor das Águas e gostaria de consultar as disponibilidades.',
    highlights: ['Espaço e tranquilidade', 'Vizinhança planejada', 'Contato com a natureza'],
  },
  {
    id: 'investir',
    title: 'INVESTIR',
    subtitle: 'Posicionamento e desenvolvimento',
    description: 'Conhecer oportunidades imobiliárias atualmente apresentadas pela corretora dentro do vetor de expansão de Barreiras.',
    tag: 'Portfólio',
    whatsappMessage: 'Olá, Rita. Gostaria de conhecer as oportunidades imobiliárias para INVESTIR no Setor das Águas.',
    highlights: ['Vetor de crescimento urbano', 'Região estruturada', 'Atendimento direto com corretora'],
  },
  {
    id: 'construir',
    title: 'CONSTRUIR',
    subtitle: 'Liberdade arquitetônica sob medida',
    description: 'Conhecer terrenos, metragens e opções compatíveis com o objetivo de desenvolver um projeto arquitetônico próprio.',
    tag: 'Terrenos & Lotes',
    whatsappMessage: 'Olá, Rita. Gostaria de conhecer terrenos e opções para CONSTRUIR no Setor das Águas.',
    highlights: ['Topografia favorável', 'Lotes para projetos autorais', 'Infraestrutura pronta para obras'],
  },
];

// Oportunidades: estrutura extensível pronta para receber imóveis reais caso fornecidos
export const OPPORTUNITIES_LIST: OpportunityProperty[] = [];
