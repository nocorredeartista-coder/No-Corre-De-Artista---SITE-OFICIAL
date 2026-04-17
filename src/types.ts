export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  subtitle?: string;
  originalPrice?: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
  indication?: string;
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

export interface EventFormData {
  nome: string;
  whatsapp: string;
  tipoEvento: string;
  dataEvento: string;
  local: string;
  quantidadePessoas: string;
  pacoteInteresse: string;
  orcamento: string;
}
