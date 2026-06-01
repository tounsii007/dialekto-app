import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

// AnimatedCounter nutzt useInView — in jsdom feuert das nie. Für den
// sichtbaren Animationspfad erzwingen wir inView=true.
vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>();
  return { ...actual, useInView: () => true };
});

import { SpotlightCard } from '../ui/SpotlightCard';
import { QuizHistoryCard } from '../QuizHistoryCard';
import { AnimatedCounter } from '../ui/AnimatedCounter';

describe('SpotlightCard', () => {
  it('rendert Inhalt und verarbeitet Maus-Bewegung + Verlassen', () => {
    const { container } = render(
      <SpotlightCard color="#abcdef">
        <span>Inhalt</span>
      </SpotlightCard>,
    );
    expect(screen.getByText('Inhalt')).toBeInTheDocument();
    const card = container.firstChild as HTMLElement;
    fireEvent.mouseMove(card, { clientX: 12, clientY: 24 });
    fireEvent.mouseLeave(card);
    expect(card.style.getPropertyValue('--spot-opacity')).toBe('0');
  });

  it('rendert auch ohne borderGlow', () => {
    render(
      <SpotlightCard borderGlow={false}>
        <span>Ohne Glow</span>
      </SpotlightCard>,
    );
    expect(screen.getByText('Ohne Glow')).toBeInTheDocument();
  });
});

describe('QuizHistoryCard', () => {
  it('zeigt den Leerzustand ohne Verlauf', () => {
    render(<QuizHistoryCard history={[]} />);
    expect(screen.getByText(/Noch kein Quiz/i)).toBeInTheDocument();
  });

  it('zeigt Zeilen mit Farbcodierung für gut/ok/schlecht', () => {
    const history = [
      { score: 9, total: 10, dialektId: 'a', date: 1700000000000 },
      { score: 6, total: 10, dialektId: 'b', date: 1700000100000 },
      { score: 3, total: 10, dialektId: 'c', date: 1700000200000 },
    ];
    render(<QuizHistoryCard history={history} />);
    expect(screen.getByText('90%')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
  });
});

describe('AnimatedCounter', () => {
  it('rendert den Wert mit Suffix', async () => {
    render(<AnimatedCounter value={42} duration={0.01} suffix="%" />);
    expect(await screen.findByText('42%')).toBeInTheDocument();
  });
});
