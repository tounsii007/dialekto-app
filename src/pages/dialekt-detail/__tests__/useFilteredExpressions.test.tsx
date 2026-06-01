import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useFilteredExpressions } from '../useFilteredExpressions';
import { getDialekt } from '../../../data/dialekte';

const d = getDialekt('bayerisch')!;

describe('useFilteredExpressions', () => {
  it('liefert ohne Filter alle Ausdrücke und die genutzten Kategorien', () => {
    const { result } = renderHook(() => useFilteredExpressions(d, '', 'all'));
    expect(result.current.filtered).toHaveLength(d.ausdruecke.length);
    expect(result.current.usedCats.length).toBeGreaterThan(0);
  });

  it('filtert nach Suchbegriff (Ausdruck)', () => {
    const term = d.ausdruecke[0].ausdruck;
    const { result } = renderHook(() => useFilteredExpressions(d, term, 'all'));
    expect(result.current.filtered.length).toBeGreaterThanOrEqual(1);
    expect(result.current.filtered.some((a) => a.ausdruck === term)).toBe(true);
  });

  it('Suche ist diakritik-/Groß-/Kleinschreibung-unabhängig', () => {
    const { result } = renderHook(() => useFilteredExpressions(d, 'SERVUS', 'all'));
    expect(result.current.filtered.some((a) => a.ausdruck.toLowerCase() === 'servus')).toBe(true);
  });

  it('filtert nach Kategorie', () => {
    const cat = d.ausdruecke[0].kategorie;
    const { result } = renderHook(() => useFilteredExpressions(d, '', cat));
    expect(result.current.filtered.every((a) => a.kategorie === cat)).toBe(true);
  });

  it('liefert leere Listen bei undefiniertem Dialekt', () => {
    const { result } = renderHook(() => useFilteredExpressions(undefined, '', 'all'));
    expect(result.current.filtered).toEqual([]);
    expect(result.current.usedCats).toEqual([]);
  });
});
