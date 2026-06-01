import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Session } from '../types';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

// useSession so mocken, dass die Session am Ende ist (idx >= cards.length)
// → der Learn-Container rendert den Summary-Zweig.
const ENDED: Session = {
  source: 'bayerisch',
  title: 'Bayerisch',
  cards: [
    {
      id: 'by-001',
      ausdruck: 'Servus',
      hochdeutsch: 'Hallo',
      bedeutung: '…',
      kategorie: 'begruessung',
      schwierigkeit: 1,
      dialektId: 'bayerisch',
      dialektName: 'Bayerisch',
      dialektFlag: '🥨',
      dialektFarbe: '#0077b6',
      dialektGradient: ['#0077b6', '#00b4d8'],
    },
  ],
  idx: 1,
  flipped: false,
  rated: { easy: 1, med: 0, hard: 0 },
};

vi.mock('../useSession', () => ({
  useSession: () => ({
    session: ENDED,
    startSession: vi.fn(),
    flip: vi.fn(),
    rate: vi.fn(),
    prev: vi.fn(),
    reset: vi.fn(),
  }),
}));

import { Learn } from '../index';

describe('Learn — Abschluss-Zweig', () => {
  it('zeigt die Zusammenfassung, wenn der Stapel durch ist', () => {
    render(
      <MemoryRouter>
        <Learn />
      </MemoryRouter>,
    );
    expect(screen.getByText('Session abgeschlossen!')).toBeInTheDocument();
    // onRestart (startSession) + onBack (reset) auslösen
    fireEvent.click(screen.getByText(/Nochmal lernen/));
    fireEvent.click(screen.getByText('Andere Quelle'));
  });
});
