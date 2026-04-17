export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
}

export interface ServiceCategory {
  title: string;
  description?: string;
  items: ServiceItem[];
}

export interface FormData {
  nomeArtistico: string;
  nomeCompleto: string;
  whatsapp: string;
  servicoDesejado: string;
  jaPossuiMusica: string;
  objetivo: string;
  orcamento: string;
}
