import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Home } from '../home';
import { Discover } from '../Discover';
import { DialektDetail } from '../DialektDetail';
import { Learn } from '../learn';
import { Quiz } from '../quiz';
import { Favorites } from '../Favorites';
import { useStore } from '../../store/useStore';

function resetStore() {
  useStore.setState({
    favoriten: [],
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
    quizHistory: [],
    lernStats: { total: 0, korrekt: 0 },
  });
}

beforeEach(resetStore);

describe('Discover', () => {
  it('zeigt den Titel und listet Dialekt-Karten', () => {
    render(
      <MemoryRouter>
        <Discover />
      </MemoryRouter>,
    );
    expect(screen.getByText('Dialekte entdecken')).toBeInTheDocument();
    expect(screen.getAllByText(/Bayerisch/).length).toBeGreaterThan(0);
  });
});

describe('DialektDetail', () => {
  function renderDetail(id: string) {
    return render(
      <MemoryRouter initialEntries={[`/dialekt/${id}`]}>
        <Routes>
          <Route path="/dialekt/:id" element={<DialektDetail />} />
        </Routes>
      </MemoryRouter>,
    );
  }

  it('rendert einen bekannten Dialekt (kein Fallback)', () => {
    renderDetail('bayerisch');
    expect(screen.queryByText(/nicht gefunden/i)).toBeNull();
    expect(screen.getAllByText(/Bayerisch/).length).toBeGreaterThan(0);
  });

  it('zeigt einen Fallback für unbekannte Dialekte', () => {
    renderDetail('gibtsnicht');
    expect(screen.getByText(/nicht gefunden/i)).toBeInTheDocument();
  });
});

describe('Favorites', () => {
  it('zeigt den Leer-Zustand ohne Favoriten', () => {
    render(
      <MemoryRouter>
        <Favorites />
      </MemoryRouter>,
    );
    expect(screen.getByText('Dein Profil')).toBeInTheDocument();
    expect(screen.getByText(/Noch keine Favoriten/i)).toBeInTheDocument();
  });

  it('rendert gespeicherte Favoriten (kein Leer-Zustand)', () => {
    useStore.setState({ favoriten: ['bayerisch.by-001'] });
    render(
      <MemoryRouter>
        <Favorites />
      </MemoryRouter>,
    );
    expect(screen.getByText('Dein Profil')).toBeInTheDocument();
    expect(screen.queryByText(/Noch keine Favoriten/i)).toBeNull();
  });
});

describe('Smoke-Render der übrigen Seiten', () => {
  it('Home rendert ohne Fehler', () => {
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(container.firstChild).toBeTruthy();
  });

  it('Learn rendert (Setup ohne Dialekt-Param)', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/lernen']}>
        <Learn />
      </MemoryRouter>,
    );
    expect(container.firstChild).toBeTruthy();
  });

  it('Quiz rendert (Setup ohne Dialekt-Param)', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/quiz']}>
        <Quiz />
      </MemoryRouter>,
    );
    expect(container.firstChild).toBeTruthy();
  });
});
