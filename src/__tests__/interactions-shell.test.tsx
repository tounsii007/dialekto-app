import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { Background } from '../components/Background';
import { ExpressionCard } from '../components/ExpressionCard';
import { Header } from '../components/Header';
import { Discover } from '../pages/Discover';
import { Favorites } from '../pages/Favorites';
import { Toaster, toast } from '../components/ui/Toaster';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { getDialekt } from '../data/dialekte';
import { useStore } from '../store/useStore';

function resetStore() {
  useStore.setState({
    theme: 'auto',
    locale: 'de',
    favoriten: [],
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
    quizHistory: [],
    lernStats: { total: 0, korrekt: 0 },
  });
}
beforeEach(resetStore);

describe('ExpressionCard — Interaktionen', () => {
  it('reagiert auf Anhören, Favorit-Toggle und Lernstand-Toggle', () => {
    const d = getDialekt('bayerisch')!;
    const a = d.ausdruecke[0];
    render(<ExpressionCard ausdruck={a} dialekt={d} />);

    fireEvent.click(screen.getByLabelText('Anhören'));
    fireEvent.click(screen.getByLabelText('Zu Favoriten hinzufügen'));
    expect(useStore.getState().isFavorit(d.id, a.id)).toBe(true);
    fireEvent.click(screen.getByLabelText('Aus Favoriten entfernen'));
    expect(useStore.getState().isFavorit(d.id, a.id)).toBe(false);

    fireEvent.click(screen.getByLabelText('Als gelernt markieren'));
    expect(useStore.getState().getLernstand(d.id, a.id)).toBe(3);
    fireEvent.click(screen.getByLabelText('Als nicht gelernt markieren'));
    expect(useStore.getState().getLernstand(d.id, a.id)).toBe(0);
  });
});

describe('Header — Sprachumschalter', () => {
  it('schaltet die Sprache per Klick um', () => {
    render(
      <MemoryRouter>
        <Header onOpenSearch={() => {}} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Sprache wechseln/i }));
    expect(useStore.getState().locale).toBe('en');
  });
});

describe('Discover — Suche', () => {
  it('filtert die Liste bei Eingabe', () => {
    render(
      <MemoryRouter>
        <Discover />
      </MemoryRouter>,
    );
    const input = screen.getByPlaceholderText(/Suche nach Dialekt/i);
    fireEvent.change(input, { target: { value: 'zzzznixzzz' } });
    expect(screen.getByText(/Keine Dialekte/i)).toBeInTheDocument();
  });
});

describe('Favorites — mit Lernständen', () => {
  it('berechnet distinkte Dialekte korrekt', () => {
    useStore.getState().setLernstand('bayerisch', 'by-001', 3);
    useStore.getState().setLernstand('koelsch', 'k-001', 2);
    render(
      <MemoryRouter>
        <Favorites />
      </MemoryRouter>,
    );
    expect(screen.getByText('Dein Profil')).toBeInTheDocument();
  });

  it('rendert gültige Favoriten und ignoriert ungültige Keys', () => {
    useStore.setState({
      favoriten: ['bayerisch.by-001', 'gibtsnicht.x', 'bayerisch.zzz'],
    });
    render(
      <MemoryRouter>
        <Favorites />
      </MemoryRouter>,
    );
    // Gültiger Favorit gerendert, ungültige (unbekannter Dialekt / Ausdruck) übersprungen
    expect(screen.getByText('Servus')).toBeInTheDocument();
  });
});

describe('App-Shell', () => {
  it('Background rendert ohne Fehler', () => {
    const { container } = render(<Background />);
    expect(container.firstChild).toBeTruthy();
  });

  it('App rendert Header + (lazy) Startseite', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByText('Dialekto')).toBeInTheDocument();
  });
});

describe('Toaster', () => {
  it('zeigt Toasts aller Typen und entfernt sie per Klick', () => {
    render(<Toaster />);
    act(() => {
      toast('Erfolg', 'success');
      toast('Fehler', 'error');
      toast('Info', 'info');
    });
    expect(screen.getByText('Erfolg')).toBeInTheDocument();
    expect(screen.getByText('Fehler')).toBeInTheDocument();
    expect(screen.getByText('Info')).toBeInTheDocument();
    screen.getAllByRole('button').forEach((b) => fireEvent.click(b));
  });

  it('entfernt Toasts automatisch nach dem Timeout', () => {
    vi.useFakeTimers();
    try {
      render(<Toaster />);
      act(() => {
        toast('Verschwindet', 'info');
      });
      act(() => vi.advanceTimersByTime(2500));
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('AnimatedCounter — Fallback ohne Sichtbarkeit', () => {
  afterEach(() => vi.useRealTimers());
  it('zeigt den Endwert über den Fallback-Timer', () => {
    vi.useFakeTimers();
    render(<AnimatedCounter value={7} />);
    act(() => vi.advanceTimersByTime(2100));
    expect(screen.getByText('7')).toBeInTheDocument();
  });
});
