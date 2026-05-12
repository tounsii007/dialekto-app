export type KategorieId =
  | 'begruessung' | 'alltag' | 'essen' | 'menschen'
  | 'gefuehle' | 'natur' | 'redensart' | 'schimpf'
  | 'zahlen' | 'orte' | 'arbeit' | 'feiern';

export interface Ausdruck {
  id: string;
  ausdruck: string;
  hochdeutsch: string;
  bedeutung: string;
  beispiel?: string;
  beispiel_hd?: string;
  kategorie: KategorieId;
  schwierigkeit?: 1 | 2 | 3; // 1 = einfach, 3 = schwer
}

export interface Dialekt {
  id: string;
  name: string;
  region: string;
  bundesland: string;
  flag: string;        // Emoji
  farbe: string;       // hex
  gradient: [string, string]; // hex pair for gradients
  beschreibung: string;
  sprecher: string;
  fact?: string;       // kleines Fun-Fact
  ausdruecke: Ausdruck[];
}

export interface AusdruckMitDialekt extends Ausdruck {
  dialektId: string;
  dialektName: string;
  dialektFlag: string;
  dialektFarbe: string;
  dialektGradient: [string, string];
}
