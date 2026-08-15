export interface BrokerInfo {
  name: string;
  title: string;
  creci: string;
  region: string;
  phone: string;
  phoneRaw: string;
  bio: string;
}

export interface InfrastructureItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  span: 'col-span-12 md:col-span-7' | 'col-span-12 md:col-span-5' | 'col-span-12 md:col-span-4' | 'col-span-12 md:col-span-8' | 'col-span-12';
  aspect: string;
}

export interface InterestProfileOption {
  id: 'morar' | 'investir' | 'construir';
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  whatsappMessage: string;
  highlights: string[];
}

export interface OpportunityProperty {
  id: string;
  title: string;
  type: string;
  area: string;
  neighborhood: string;
  status: string;
  price?: string;
  image?: string;
  link?: string;
  features?: string[];
}
