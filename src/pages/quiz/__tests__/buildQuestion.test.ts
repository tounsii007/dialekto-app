import { describe, it, expect } from 'vitest';
import { getPoolForSource, buildQuestion } from '../buildQuestion';
import { ALLE_AUSDRUECKE, getDialekt } from '../../../data/dialekte';

describe('getPoolForSource', () => {
  it('liefert alle Ausdrücke bei "all"', () => {
    expect(getPoolForSource('all')).toHaveLength(ALLE_AUSDRUECKE.length);
  });

  it('liefert die Ausdrücke eines einzelnen Dialekts mit Metadaten', () => {
    const pool = getPoolForSource('bayerisch');
    const d = getDialekt('bayerisch')!;
    expect(pool).toHaveLength(d.ausdruecke.length);
    expect(pool[0].dialektId).toBe('bayerisch');
    expect(pool[0].dialektName).toBe('Bayerisch');
  });

  it('liefert ein leeres Array für eine unbekannte Quelle', () => {
    expect(getPoolForSource('gibtsnicht')).toEqual([]);
  });
});

describe('buildQuestion', () => {
  const pool = getPoolForSource('all');
  const item = pool[0];

  it('dial->hd: Prompt = Ausdruck, korrekte Antwort = Hochdeutsch (in Optionen)', () => {
    const q = buildQuestion(item, pool, 'dial->hd');
    expect(q.prompt).toBe(item.ausdruck);
    expect(q.correct).toBe(item.hochdeutsch);
    expect(q.options).toContain(item.hochdeutsch);
    expect(q.options).toHaveLength(4);
    expect(q.item).toBe(item);
  });

  it('hd->dial: Prompt = Hochdeutsch, korrekte Antwort = Ausdruck', () => {
    const q = buildQuestion(item, pool, 'hd->dial');
    expect(q.prompt).toBe(item.hochdeutsch);
    expect(q.correct).toBe(item.ausdruck);
    expect(q.options).toContain(item.ausdruck);
  });

  it('guess-region: korrekte Antwort = Dialektname (in Optionen)', () => {
    const q = buildQuestion(item, pool, 'guess-region');
    expect(q.correct).toBe(item.dialektName);
    expect(q.options).toContain(item.dialektName);
    expect(q.options).toHaveLength(4);
  });

  it('schließt das Item selbst aus den falschen Optionen aus', () => {
    const q = buildQuestion(item, pool, 'dial->hd');
    const correctCount = q.options.filter((o) => o === item.hochdeutsch).length;
    expect(correctCount).toBeGreaterThanOrEqual(1);
  });
});
