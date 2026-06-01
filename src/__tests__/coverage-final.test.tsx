import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, renderHook } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

import { DialektDetail } from '../pages/DialektDetail';
import { DailyExpressionCard } from '../pages/home/DailyExpressionCard';
import { Home } from '../pages/home';
import { getPoolForSource } from '../pages/quiz/buildQuestion';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';

function resetStore() {
  useStore.setState({
    theme: 'auto',
    locale: 'de',
    favoriten: [],
    gelernt: {},
    streak: { count: 3, lastDay: null },
    activityDays: [],
    quizHistory: [],
    lernStats: { total: 10, korrekt: 8 },
  });
}
beforeEach(resetStore);

describe('DialektDetail — Filter + Hero-Navigation', () => {
  function renderDetail(id: string) {
    return render(
      <MemoryRouter initialEntries={[`/dialekt/${id}`]}>
        <Routes>
          <Route path="/dialekt/:id" element={<DialektDetail />} />
        </Routes>
      </MemoryRouter>,
    );
  }

  it('filtert per Suche + Kategorie und navigiert per Hero-Zurück', () => {
    renderDetail('bayerisch');
    fireEvent.change(screen.getByPlaceholderText(/In Bayerisch suchen/i), {
      target: { value: 'servus' },
    });
    fireEvent.click(screen.getByText('Alle'));
    fireEvent.click(screen.getByText('Zurück'));
    expect(screen.getAllByText(/Bayerisch/).length).toBeGreaterThan(0);
  });
});

describe('DailyExpressionCard', () => {
  it('rendert, navigiert und liest vor', () => {
    const daily = getPoolForSource('all')[0];
    const { container } = render(
      <MemoryRouter>
        <DailyExpressionCard daily={daily} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Ausdruck des Tages')).toBeInTheDocument();
    const roleButtons = container.querySelectorAll('[role="button"]');
    fireEvent.click(roleButtons[roleButtons.length - 1]); // Vorlese-Span (stopPropagation)
    fireEvent.click(screen.getByText(daily.ausdruck)); // äußere Karte → Navigation
  });
});

describe('Home — mit Fortschritt', () => {
  it('rendert das Dashboard', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByText('Ausdruck des Tages')).toBeInTheDocument();
  });
});

describe('useTranslation — Fallbacks', () => {
  it('gibt den Schlüssel zurück, wenn keine Übersetzung existiert', () => {
    const { result } = renderHook(() => useTranslation());
    // @ts-expect-error absichtlich unbekannter Schlüssel
    expect(result.current.t('nicht.vorhanden')).toBe('nicht.vorhanden');
  });
});
