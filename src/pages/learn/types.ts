import type { AusdruckMitDialekt } from '../../data/types';

export type Rating = 1 | 2 | 3;

export interface Session {
  source: string;
  title: string;
  cards: AusdruckMitDialekt[];
  idx: number;
  flipped: boolean;
  rated: { easy: number; med: number; hard: number };
}
