import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

import { Learn } from '../index';
import { SummaryScreen } from '../SummaryScreen';
import type { Session } from '../types';
import { useStore } from '../../../store/useStore';

function endedSession(over: Partial<Session['rated']> = {}): Session {
  return {
    source: 'bayerisch',
    title: 'Bayerisch',
    cards: [],
    idx: 0,
    flipped: false,
    rated: { easy: 5, med: 2, hard: 1, ...over },
  };
}

beforeEach(() => {
  useStore.setState({
    favoriten: [],
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
  });
});

describe('Learn-Flow', () => {
  it('zeigt den Setup-Screen mit Quellen', () => {
    render(
      <MemoryRouter>
        <Learn />
      </MemoryRouter>,
    );
    expect(screen.getByText('🃏 Karteikarten')).toBeInTheDocument();
    expect(screen.getByText('Bunt gemischt')).toBeInTheDocument();
  });

  it('startet eine Session für einen einzelnen Dialekt', () => {
    render(
      <MemoryRouter>
        <Learn />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText('Sächsisch'));
    expect(screen.getByText(/^1 \//)).toBeInTheDocument();
  });

  it('startet eine Session und erlaubt Flip, Bewerten und Favorisieren', () => {
    render(
      <MemoryRouter>
        <Learn />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText('Bunt gemischt'));
    // FlashcardScreen aktiv → Fortschritt "1 / N"
    expect(screen.getByText(/^1 \//)).toBeInTheDocument();
    // Favorit setzen
    fireEvent.click(screen.getByText('Zu Favoriten'));
    expect(screen.getByText('Favorit')).toBeInTheDocument();
    // Bewerten → nächste Karte (idx 2)
    fireEvent.click(screen.getByText('Mittel'));
    expect(screen.getByText(/^2 \//)).toBeInTheDocument();
    // Zurück-Button ist jetzt aktiv
    fireEvent.click(screen.getByText('Leicht'));
    expect(screen.getByText(/^3 \//)).toBeInTheDocument();
  });
});

describe('SummaryScreen', () => {
  it('zeigt die Bilanz und löst die Buttons aus (easy > hard)', () => {
    const onRestart = vi.fn();
    const onBack = vi.fn();
    render(<SummaryScreen session={endedSession()} onRestart={onRestart} onBack={onBack} />);
    expect(screen.getByText('Session abgeschlossen!')).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Nochmal lernen/));
    fireEvent.click(screen.getByText('Andere Quelle'));
    expect(onRestart).toHaveBeenCalledTimes(1);
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('funktioniert auch wenn hard >= easy (kleine Feier)', () => {
    render(
      <SummaryScreen
        session={endedSession({ easy: 0, hard: 3 })}
        onRestart={vi.fn()}
        onBack={vi.fn()}
      />,
    );
    expect(screen.getByText('Session abgeschlossen!')).toBeInTheDocument();
  });
});
