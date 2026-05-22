import type { AusdruckMitDialekt } from '../../data/types';

export type Direction = 'dial->hd' | 'hd->dial' | 'guess-region';

export const QUIZ_LENGTH = 10;

export interface Question {
  prompt: string;
  sub: string;
  correct: string;
  options: string[];
  item: AusdruckMitDialekt;
}

export interface QuizState {
  source: string;
  direction: Direction;
  questions: Question[];
  idx: number;
  score: number;
  history: { correct: boolean }[];
  selected: string | null;
}
