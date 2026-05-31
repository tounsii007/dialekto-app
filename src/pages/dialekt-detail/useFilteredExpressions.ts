import { useMemo } from 'react';
import type { Dialekt } from '../../data/types';
import { KATEGORIEN } from '../../data/kategorien';
import { normalize } from '../../lib/utils';

export function useFilteredExpressions(d: Dialekt | null | undefined, query: string, cat: string) {
  const usedCats = useMemo(() => {
    if (!d) return [];
    const ids = Array.from(new Set(d.ausdruecke.map((a) => a.kategorie)));
    return ids.map((id) => KATEGORIEN[id]).filter(Boolean);
  }, [d]);

  const filtered = useMemo(() => {
    if (!d) return [];
    const n = normalize(query);
    return d.ausdruecke.filter((a) => {
      if (cat !== 'all' && a.kategorie !== cat) return false;
      if (!n) return true;
      return (
        normalize(a.ausdruck).includes(n) ||
        normalize(a.hochdeutsch).includes(n) ||
        normalize(a.bedeutung).includes(n)
      );
    });
  }, [d, query, cat]);

  return { usedCats, filtered };
}
