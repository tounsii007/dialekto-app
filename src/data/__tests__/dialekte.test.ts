import { describe, it, expect } from 'vitest';
import { KATEGORIEN } from '../kategorien';
import type { KategorieId } from '../types';

const KATEGORIE_IDS: KategorieId[] = [
  'begruessung',
  'alltag',
  'essen',
  'menschen',
  'gefuehle',
  'natur',
  'redensart',
  'schimpf',
  'zahlen',
  'orte',
  'arbeit',
  'feiern',
];

describe('KATEGORIEN', () => {
  it('exports an entry for every KategorieId', () => {
    for (const id of KATEGORIE_IDS) {
      expect(KATEGORIEN[id]).toBeDefined();
      expect(KATEGORIEN[id].id).toBe(id);
    }
  });

  it('every kategorie has a label and an icon emoji', () => {
    for (const id of KATEGORIE_IDS) {
      const kat = KATEGORIEN[id];
      expect(kat.label).toBeTruthy();
      expect(kat.label.length).toBeGreaterThan(0);
      expect(kat.icon).toBeTruthy();
      // Emoji icons are 1-4 code points, never an empty string
      expect(kat.icon.length).toBeGreaterThan(0);
    }
  });

  it('no two kategorien share the same label', () => {
    const labels = KATEGORIE_IDS.map((id) => KATEGORIEN[id].label);
    const unique = new Set(labels);
    expect(unique.size).toBe(labels.length);
  });
});
