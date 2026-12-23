import type { IconName } from '../../shared/components/icon';

export type QuoteTheme =
  | 'Eucaristia'
  | 'Felicidade'
  | 'Santidade'
  | 'Virgem Maria'
  | 'Caridade'
  | 'Vida e morte'
  | 'Tecnologia'
  | 'Juventude';

export interface Quote {
  id: string;
  text: string;
  theme: QuoteTheme;
  context?: string;
}

export type CuriosityTopic =
  | 'Tecnologia'
  | 'Vida espiritual'
  | 'Personalidade'
  | 'Caridade'
  | 'Doença e partida'
  | 'Depois da morte'
  | 'Família';

export interface Curiosity {
  id: string;
  title: string;
  text: string;
  topic: CuriosityTopic;
  icon: IconName;
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
}

export interface EucharisticMiracle {
  id: string;
  place: string;
  country: string;
  date: string;
  text: string;
  /** Longitude e latitude, na ordem usada pelo d3-geo. */
  coordinates: [number, number];
}

export interface Fact {
  label: string;
  value: string;
}

export type BiographyBlock =
  | { type: 'text'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: { label?: string; text: string }[] };

export interface BiographyChapter {
  id: string;
  title: string;
  years: string;
  blocks: BiographyBlock[];
}
