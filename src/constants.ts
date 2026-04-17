import { ServiceCategory } from './types';

export const WHATSAPP_NUMBER = '5511989738635';
export const LOVE_LOVE_LESTE_FORM_URL = 'https://forms.gle/KBSpCW3Q2NEK37zF7';

export const SERVICOS_MUSICAIS: ServiceCategory = {
  title: 'Produção Musical',
  items: [
    {
      id: 'prod-basico',
      name: 'Básico',
      price: 'R$300',
      features: ['Captação de voz', 'Mix e master', 'Beat free (uso apenas no YouTube)'],
      ctaText: 'Quero testar minha música',
    },
    {
      id: 'prod-intermediario',
      name: 'Intermediário',
      price: 'R$600',
      features: ['Produção completa', 'Captação de voz', 'Mix e master', 'Beat exclusivo + licença', 'Direcionamento vocal'],
      ctaText: 'Quero minha música profissional',
    },
    {
      id: 'prod-completo',
      name: 'Completo',
      price: 'R$900',
      highlighted: true,
      features: ['Produção completa', 'Captação de voz', 'Mix e master', 'Beat exclusivo + licença', 'Direcionamento vocal', 'Mentoria (registro de música)', 'Distribuição', 'Capa do lançamento'],
      ctaText: 'Quero lançar meu som',
    },
  ],
};

export const SERVICOS_AUDIOVISUAL: ServiceCategory = {
  title: 'Audiovisual',
  items: [
    {
      id: 'video-clipe',
      name: 'Videoclipe',
      price: 'R$500',
      originalPrice: 'R$700',
      features: ['Gravação', 'Edição profissional', 'Direção básica'],
      ctaText: 'Quero meu clipe',
    },
    {
      id: 'visualizer',
      name: 'Visualizer',
      price: 'R$250',
      features: ['Loop visual', 'Vídeo para YouTube'],
      ctaText: 'Quero visualizer',
    },
    {
      id: 'lyric-video',
      name: 'Lyric Video',
      price: 'R$195',
      features: ['Letra animada'],
      ctaText: 'Quero lyric video',
    },
  ],
};

export const STREET_CLIPE: ServiceCategory = {
  title: 'Street Clipe',
  description: 'Camping — Alta demanda',
  items: [
    {
      id: 'camping-clipe',
      name: 'Camping de Clipe',
      price: 'R$399 por vaga',
      features: ['Gravação de street clipes em formato coletivo', '20 vagas por edição', 'Até 10 clipes gravados no dia', 'Locação estratégica na cidade', 'Ideal para conteúdo rápido e lançamento'],
      ctaText: 'Quero garantir minha vaga',
      highlighted: true,
    },
  ],
};

export const DESIGN_IDENTITY: ServiceCategory = {
  title: 'Design / Identidade',
  items: [
    {
      id: 'capa',
      name: 'Capa',
      price: 'R$60',
      originalPrice: 'R$90',
      features: ['Arte profissional'],
      ctaText: 'Criar minha capa',
    },
    {
      id: 'press-kit',
      name: 'Press Kit',
      price: 'R$150 a R$300',
      features: ['Montar seu material'],
      ctaText: 'Montar meu material',
    },
    {
      id: 'artes',
      name: 'Artes',
      price: 'R$50 a R$150',
      features: ['Criar minhas artes'],
      ctaText: 'Criar minhas artes',
    },
  ],
};

export const EXPERIENCE_STAGE: ServiceCategory = {
  title: 'Experiência / Palco',
  items: [
    {
      id: 'love-love-leste',
      name: 'Love Love Leste',
      price: 'Consultar',
      features: ['Apresentação ao vivo', 'Público real'],
      ctaText: 'Quero me apresentar',
    },
  ],
};

export const EXTRAS = [
  'Transporte',
  'Fotografia',
  'Conteúdo',
  'Tráfego pago',
];

export const COMBOS: ServiceCategory = {
  title: 'Pacotes Especiais',
  items: [
    {
      id: 'combo-completo',
      name: 'Lançamento Completo',
      price: 'A partir de R$1.300',
      highlighted: true,
      features: ['Produção', 'Capa', 'Distribuição', 'Visualizer ou clipe', 'Estratégia de lançamento'],
      ctaText: 'Quero pacote completo',
    },
  ],
};

export const EVENT_PACKAGES: ServiceCategory = {
  title: '🎉 FESTAS & EVENTOS',
  items: [
    {
      id: 'event-start',
      name: 'PACOTE START',
      subtitle: 'Entrada ideal para eventos pequenos',
      price: 'R$900 a R$1.300',
      features: ['Flyer digital (convite)', 'DJ (até 4h)', '1 caixa de som básica (ambiente pequeno)', 'Apoio na organização'],
      indication: 'Aniversários simples, resenha, eventos pequenos',
      ctaText: '👉 Quero montar minha festa',
    },
    {
      id: 'event-vibe',
      name: 'PACOTE VIBE',
      subtitle: 'Onde começa a experiência',
      price: 'R$1.500 a R$2.200',
      features: ['Flyer + arte de divulgação', 'DJ + som profissional', '1 atração (cantor ou grupo de samba)'],
      indication: 'Aniversários maiores, eventos familiares',
      ctaText: '👉 Quero minha festa com vibe',
    },
    {
      id: 'event-experience',
      name: 'PACOTE EXPERIÊNCIA',
      subtitle: 'Evento estruturado de verdade',
      price: 'R$2.800 a R$3.800',
      features: ['Identidade visual + flyers', 'DJ + som completo', 'Cantor ou grupo de samba', 'Animador (adulto ou infantil)'],
      indication: 'Eventos médios, festas com público',
      ctaText: '👉 Quero evento completo',
    },
    {
      id: 'event-impact',
      name: 'PACOTE IMPACTO',
      subtitle: 'Evento grande, profissional e memorável',
      price: 'R$4.500 a R$6.500+',
      highlighted: true,
      features: ['Produção completa', 'DJ + som completo', 'Cantor + grupo de samba', 'Animador profissional', 'Brinquedo infantil', 'Decoração', 'Direção completa (roteiro da festa)'],
      indication: 'Casamento, formatura, eventos grandes',
      ctaText: '🔥 Quero evento de impacto',
    },
  ],
};

export const EVENT_EXTRAS = [
  { name: 'Iluminação', price: 'R$200 a R$2000' },
  { name: 'Fotógrafo', price: 'R$250 a R$3000' },
  { name: 'Filmagem', price: 'R$300 a R$5000' },
  { name: 'Horas extras', price: 'R$150 a R$300/h' },
  { name: 'Atração extra', price: 'R$300 a R$5000' },
];

export const MOB_WHATSAPP_NUMBER = '5511939104626';
export const MOB_APP_URL = 'https://no-corre-mob.vercel.app/';

export const MOB_SERVICES = [
  'Corridas particulares',
  'Transporte para shows e eventos',
  'Levar e buscar em consultas (idosos e famílias)',
  'Transporte para gravações, instrumentos e produções',
  'Corridas agendadas',
];

export const MOB_DIFFERENTIALS = [
  'Atendimento humano',
  'Segurança e confiança',
  'Motorista com cuidado e atenção',
  'Playlist personalizada na viagem',
  'Foco em artistas e comunidade',
];
