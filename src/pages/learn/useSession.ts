import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ALLE_AUSDRUECKE, getDialekt } from '../../data/dialekte';
import { shuffle } from '../../lib/utils';
import { useStore } from '../../store/useStore';
import type { AusdruckMitDialekt } from '../../data/types';
import type { Rating, Session } from './types';

function buildCards(source: string): { cards: AusdruckMitDialekt[]; title: string } | null {
  if (source === 'all') {
    return { cards: ALLE_AUSDRUECKE.slice(), title: 'Alle Dialekte' };
  }
  const d = getDialekt(source);
  if (!d) return null;
  const cards = d.ausdruecke.map((a) => ({
    ...a,
    dialektId: d.id,
    dialektName: d.name,
    dialektFlag: d.flag,
    dialektFarbe: d.farbe,
    dialektGradient: d.gradient,
  }));
  return { cards, title: d.name };
}

export function useSession() {
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState<Session | null>(null);
  const setLernstand = useStore((s) => s.setLernstand);

  const startSession = useCallback((source: string) => {
    const built = buildCards(source);
    if (!built) return;
    setSession({
      source,
      title: built.title,
      cards: shuffle(built.cards),
      idx: 0,
      flipped: false,
      rated: { easy: 0, med: 0, hard: 0 },
    });
  }, []);

  useEffect(() => {
    const d = searchParams.get('dialekt');
    if (d) startSession(d);
  }, [searchParams, startSession]);

  const flip = useCallback(() => {
    setSession((s) => (s ? { ...s, flipped: !s.flipped } : s));
  }, []);

  const rate = useCallback(
    (stand: Rating) => {
      setSession((s) => {
        if (!s) return s;
        const c = s.cards[s.idx];
        setLernstand(c.dialektId, c.id, stand);
        const rated = { ...s.rated };
        if (stand === 3) rated.easy++;
        else if (stand === 2) rated.med++;
        else rated.hard++;
        return { ...s, idx: s.idx + 1, flipped: false, rated };
      });
    },
    [setLernstand],
  );

  const prev = useCallback(() => {
    setSession((s) => (s && s.idx > 0 ? { ...s, idx: s.idx - 1, flipped: false } : s));
  }, []);

  const reset = useCallback(() => setSession(null), []);

  return { session, startSession, flip, rate, prev, reset };
}
