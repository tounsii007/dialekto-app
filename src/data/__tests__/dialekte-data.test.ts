import { describe, it, expect } from 'vitest';
import { DIALEKTE, DIALEKT_INDEX, ALLE_AUSDRUECKE, getDialekt } from '../dialekte';
import { KATEGORIEN } from '../kategorien';

describe('Dialekt-Datensatz', () => {
  it('enthält 12 Dialekte', () => {
    expect(DIALEKTE).toHaveLength(12);
  });

  it('hat eindeutige Dialekt-IDs', () => {
    const ids = DIALEKTE.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('jeder Dialekt trägt die Pflicht-Metadaten', () => {
    for (const d of DIALEKTE) {
      expect(d.id).toBeTruthy();
      expect(d.name).toBeTruthy();
      expect(d.region).toBeTruthy();
      expect(d.bundesland).toBeTruthy();
      expect(d.flag).toBeTruthy();
      expect(d.farbe).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(d.gradient).toHaveLength(2);
      expect(d.beschreibung.length).toBeGreaterThan(20);
      expect(d.ausdruecke.length).toBeGreaterThan(0);
    }
  });

  it('DIALEKT_INDEX bildet jede ID auf den passenden Dialekt ab', () => {
    for (const d of DIALEKTE) {
      expect(DIALEKT_INDEX[d.id]).toBe(d);
    }
  });
});

describe('Ausdrücke', () => {
  it('ALLE_AUSDRUECKE entspricht der Summe der Dialekt-Ausdrücke', () => {
    const sum = DIALEKTE.reduce((n, d) => n + d.ausdruecke.length, 0);
    expect(ALLE_AUSDRUECKE).toHaveLength(sum);
  });

  it('Ausdruck-IDs sind innerhalb eines Dialekts eindeutig', () => {
    for (const d of DIALEKTE) {
      const ids = d.ausdruecke.map((a) => a.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('zusammengesetzte Schlüssel (dialektId.id) sind global eindeutig', () => {
    const keys = ALLE_AUSDRUECKE.map((a) => `${a.dialektId}.${a.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('jeder Ausdruck hat Pflichtfelder, gültige Kategorie und Schwierigkeit 1–3', () => {
    for (const d of DIALEKTE) {
      for (const a of d.ausdruecke) {
        expect(a.id).toBeTruthy();
        expect(a.ausdruck).toBeTruthy();
        expect(a.hochdeutsch).toBeTruthy();
        expect(a.bedeutung).toBeTruthy();
        expect(KATEGORIEN[a.kategorie]).toBeDefined();
        expect([1, 2, 3]).toContain(a.schwierigkeit);
      }
    }
  });

  it('ALLE_AUSDRUECKE trägt gültige Dialekt-Metadaten', () => {
    for (const a of ALLE_AUSDRUECKE) {
      expect(DIALEKT_INDEX[a.dialektId]).toBeDefined();
      expect(a.dialektName).toBeTruthy();
    }
  });
});

describe('getDialekt', () => {
  it('liefert den Dialekt für eine bekannte ID', () => {
    expect(getDialekt('bayerisch')?.id).toBe('bayerisch');
  });
  it('liefert null für eine unbekannte ID', () => {
    expect(getDialekt('gibtsnicht')).toBeNull();
  });
  it('liefert null für undefined', () => {
    expect(getDialekt(undefined)).toBeNull();
  });
});
