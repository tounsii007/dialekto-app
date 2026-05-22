import { useEffect } from 'react';
import type { Rating, Session } from './types';

interface Handlers {
  session: Session | null;
  flip: () => void;
  prev: () => void;
  rate: (stand: Rating) => void;
}

const TYPING_TAGS = new Set(['INPUT', 'TEXTAREA']);

export function useLearnKeyboard({ session, flip, prev, rate }: Handlers) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!session) return;
      if (TYPING_TAGS.has((e.target as HTMLElement)?.tagName)) return;
      if (session.idx >= session.cards.length) return;

      if (e.key === ' ')             { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowLeft')  prev();
      else if (e.key === 'ArrowRight') { if (session.flipped) rate(3); }
      else if (e.key === '1')          rate(1);
      else if (e.key === '2')          rate(2);
      else if (e.key === '3')          rate(3);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, flip, prev, rate]);
}
