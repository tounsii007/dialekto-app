import type { KategorieId } from './types';

export interface Kategorie {
  id: KategorieId;
  label: string;
  icon: string;
}

export const KATEGORIEN: Record<KategorieId, Kategorie> = {
  begruessung: { id: 'begruessung', label: 'Begrüßung',     icon: '👋' },
  alltag:      { id: 'alltag',      label: 'Alltag',         icon: '☀️' },
  essen:       { id: 'essen',       label: 'Essen & Trinken', icon: '🥨' },
  menschen:    { id: 'menschen',    label: 'Menschen',        icon: '🧑' },
  gefuehle:    { id: 'gefuehle',    label: 'Gefühle',         icon: '😄' },
  natur:       { id: 'natur',       label: 'Natur & Wetter',  icon: '🌳' },
  redensart:   { id: 'redensart',   label: 'Redensart',       icon: '💬' },
  schimpf:     { id: 'schimpf',     label: 'Schimpf & Spott', icon: '😤' },
  zahlen:      { id: 'zahlen',      label: 'Zahlen & Zeit',   icon: '🕐' },
  orte:        { id: 'orte',        label: 'Orte',            icon: '🏛️' },
  arbeit:      { id: 'arbeit',      label: 'Arbeit & Beruf',  icon: '💼' },
  feiern:      { id: 'feiern',      label: 'Feiern & Brauch', icon: '🎉' }
};

export const KATEGORIE_LIST = Object.values(KATEGORIEN);
