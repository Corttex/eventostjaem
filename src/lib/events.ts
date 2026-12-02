export type EventId = 'juiz-arbitral' | 'seminario-30-anos';

export interface ScheduleItem {
  time: string;
  activity: string;
  description: string;
}

export interface IncludedItem {
  title: string;
  description: string;
  icon: 'book' | 'coffee' | 'award' | 'gift' | 'shield' | 'graduation';
}

export interface EventConfig {
  id: EventId;
  badge: string;
  cardTag: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  dateLabel: string;
  timeLabel: string;
  dateShort: string;
  venueName: string;
  venueShort: string;
  address: string;
  addressComplement: string;
  whatsapp?: string;
  pixPrice: number;
  cardPrice: number;
  maxInstallments: number;
  hasOptionals: boolean;
  ticketTypePrefix: string;
  mapsUrl: string;
  wazeUrl: string;
  infrastructure: string[];
  included: IncludedItem[];
  schedule: ScheduleItem[];
}

export const KIT_PRICE = 109.90;
export const BUFFET_PRICE = 139.90;

export const EVENTS: Record<EventId, EventConfig> = {
  'juiz-arbitral': {
    id: 'juiz-arbitral',
    badge: 'Imersão Presencial • Formação Completa',
    cardTag: 'Destaque Principal',
    title: 'Seja um Juiz Arbitral e Mediador',
    shortTitle: 'Seja um Juiz Arbitral e Mediador',
    subtitle: 'Imersão Presencial Completa (8 horas de formação)',
    description:
      'Formação prática intensiva com fundamentos da Lei de Arbitragem (Lei 9.307/96), Mediação e Conciliação (Lei 13.140/15), oficina de audiência e estruturação de sentença arbitral.',
    dateLabel: 'Dia 11',
    timeLabel: 'Das 09h às 18h (8h de formação)',
    dateShort: 'Dia 11 • 09h às 18h',
    venueName: 'FastOffice Escritórios Virtuais Brasília — Asa Norte',
    venueShort: 'FastOffice Asa Norte',
    address: 'SCLN 116, Bloco I, Edifício Cedro, 1º Andar / Sala 207',
    addressComplement: 'Asa Norte, Brasília/DF • CEP: 70773-590',
    whatsapp: '(61) 9 9988-6655',
    pixPrice: 250.00,
    cardPrice: 250.00,
    maxInstallments: 5,
    hasOptionals: false,
    ticketTypePrefix: 'JUIZ_ARBITRAL_MEDIADOR',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=SCLN+116+Bloco+I+Edificio+Cedro+Asa+Norte+Brasilia+DF',
    wazeUrl: 'https://waze.com/ul?q=SCLN+116+Bloco+I+Asa+Norte+Brasilia+DF',
    infrastructure: [
      'Auditório principal climatizado e equipado',
      'Sala de treinamento com mesas e cadeiras executivas',
      'Sala de reunião multimídia com TV e notebooks',
      'Sala executiva privativa',
      'Recepção dedicada para credenciamento e Wi-Fi corporativo',
    ],
    included: [
      {
        title: 'Apostila Nova 2027',
        description: 'Material didático completo e atualizado para atuação prática',
        icon: 'book',
      },
      {
        title: 'Água e Café durante o dia todo',
        description: 'Estação permanente de café e água mineral das 09h às 18h',
        icon: 'coffee',
      },
      {
        title: 'Certificado de Participação',
        description: 'Certificado institucional com carga horária integral (8 horas)',
        icon: 'award',
      },
      {
        title: 'Brinde Exclusivo',
        description: 'Kit especial entregue presencialmente aos participantes',
        icon: 'gift',
      },
    ],
    schedule: [
      {
        time: '09h00 – 09h30',
        activity: 'Credenciamento & Café de Boas-Vindas',
        description: 'Recepção, entrega da Apostila Nova 2027 e networking inicial.',
      },
      {
        time: '09h30 – 12h00',
        activity: 'Fundamentos da Arbitragem (Lei 9.307/96) e Normas CAMEB',
        description: 'Cláusula compromissória, competência do árbitro, ética e segurança jurídica.',
      },
      {
        time: '12h00 – 13h30',
        activity: 'Intervalo para Almoço',
        description: 'Pausa livre para almoço nas proximidades da SCLN 116 Asa Norte.',
      },
      {
        time: '13h30 – 15h30',
        activity: 'Mediação e Conciliação na Prática (Lei 13.140/15)',
        description: 'Técnicas de condução de diálogo, gestão de conflitos e lavratura de termos.',
      },
      {
        time: '15h30 – 17h30',
        activity: 'Oficina de Audiência e Sentença Arbitral',
        description: 'Simulação prática de procedimento arbitral e estruturação de sentença.',
      },
      {
        time: '17h30 – 18h00',
        activity: 'Entrega de Certificados & Brinde Exclusivo',
        description: 'Encerramento oficial, fotos institucionais e orientações de credenciamento.',
      },
    ],
  },
  'seminario-30-anos': {
    id: 'seminario-30-anos',
    badge: 'Convite Especial Oficial • 30 Anos de Arbitragem',
    cardTag: 'Edição de Fevereiro 2027',
    title: 'Seminário Nacional — 30 Anos da Arbitragem e Mediação no Brasil',
    shortTitle: 'Seminário Nacional 30 Anos',
    subtitle: 'Em comemoração aos 30 anos da Arbitragem e Mediação no Brasil',
    description:
      'Magistrados, árbitros, mediadores, advogados e lideranças institucionais reunidos no mais sofisticado complexo corporativo e gastronômico do DF para um dia histórico de debates sobre o futuro da justiça multiportas.',
    dateLabel: 'Edição de Fevereiro de 2027',
    timeLabel: 'Das 09h às 18h',
    dateShort: 'Fevereiro de 2027 • 09h às 18h',
    venueName: 'Versá Restaurante & Eventos',
    venueShort: 'Versá Restaurante & Eventos',
    address: 'SIBS Quadra 2, Conjunto B, Lotes 3/5',
    addressComplement: 'Setor de Indústria Bernardo Sayão — Núcleo Bandeirante, Brasília/DF • CEP: 71736-202',
    pixPrice: 390.00,
    cardPrice: 490.00,
    maxInstallments: 10,
    hasOptionals: true,
    ticketTypePrefix: 'INGRESSO_UNICO',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=SIBS+Quadra+2+Conjunto+B+Lotes+3+Nucleo+Bandeirante+Brasilia+DF',
    wazeUrl: 'https://waze.com/ul?q=SIBS+Quadra+2+Nucleo+Bandeirante+Brasilia+DF',
    infrastructure: [
      'Complexo com mais de 6.400 m² em 4 pavimentos',
      'Salão de convenções no 2º pavimento com acústica profissional',
      'Foyer nobre para recepção e networking institucional',
      'Acessibilidade integral, elevadores e estacionamento privativo',
    ],
    included: [
      {
        title: 'Entrega de Certificados Oficiais',
        description: 'Certificado institucional com carga horária completa',
        icon: 'award',
      },
      {
        title: 'Credencial Oficial do Evento',
        description: 'Identificação solene de participante',
        icon: 'shield',
      },
      {
        title: 'Apostila Oficial do Evento',
        description: 'Material didático de apoio encadernado',
        icon: 'book',
      },
      {
        title: 'E-book Digital Exclusivo',
        description: 'Obra doutrinária comemorativa dos 30 anos',
        icon: 'graduation',
      },
      {
        title: 'Água Mineral e Café Quente à Vontade',
        description: 'Estações permanentes de café de alta qualidade e água das 09h às 18h',
        icon: 'coffee',
      },
    ],
    schedule: [
      {
        time: '09h00 – 09h45',
        activity: 'Recepção Solene & Credenciamento no Foyer Nobre',
        description: 'Entrega de credenciais, apostila oficial e café de boas-vindas.',
      },
      {
        time: '09h45 – 12h00',
        activity: 'Abertura da Mesa Diretora & Conferência Magna',
        description: '30 Anos da Lei de Arbitragem no Brasil: avanços e segurança jurídica.',
      },
      {
        time: '12h00 – 14h00',
        activity: 'Intervalo para Almoço',
        description: 'Buffet Versá (opcional) e networking institucional.',
      },
      {
        time: '14h00 – 16h30',
        activity: 'Painéis Temáticos com Palestrantes Oficiais',
        description: 'Mediação Civil, Arbitragem no Agronegócio e Justiça Multiportas.',
      },
      {
        time: '16h30 – 18h00',
        activity: 'Solenidade de Encerramento & Certificação',
        description: 'Entrega dos certificados oficiais e registros da Mesa Diretora.',
      },
    ],
  },
};

export const EVENT_LIST: EventConfig[] = [
  EVENTS['juiz-arbitral'],
  EVENTS['seminario-30-anos'],
];

export function resolveEventId(raw?: string | null): EventId {
  if (raw === 'juiz-arbitral') return 'juiz-arbitral';
  return 'seminario-30-anos';
}
