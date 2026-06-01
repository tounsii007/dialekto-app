import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useStore, useLernStats, useQuizGenauigkeit } from '../useStore';

function reset() {
  useStore.setState({
    theme: 'auto',
    favoriten: [],
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
    quizHistory: [],
    lernStats: { total: 0, korrekt: 0 },
  });
}

beforeEach(reset);

describe('useStore — Theme', () => {
  it('setTheme setzt das Theme', () => {
    useStore.getState().setTheme('dark');
    expect(useStore.getState().theme).toBe('dark');
  });

  it('cycleTheme rotiert light → dark → auto → light und gibt das nächste zurück', () => {
    useStore.setState({ theme: 'light' });
    expect(useStore.getState().cycleTheme()).toBe('dark');
    expect(useStore.getState().theme).toBe('dark');
    expect(useStore.getState().cycleTheme()).toBe('auto');
    expect(useStore.getState().cycleTheme()).toBe('light');
  });
});

describe('useStore — Favoriten', () => {
  it('toggleFavorit fügt hinzu und entfernt, mit korrektem Rückgabewert', () => {
    expect(useStore.getState().isFavorit('bayerisch', 'by-001')).toBe(false);
    expect(useStore.getState().toggleFavorit('bayerisch', 'by-001')).toBe(true);
    expect(useStore.getState().isFavorit('bayerisch', 'by-001')).toBe(true);
    expect(useStore.getState().favoriten).toContain('bayerisch.by-001');
    expect(useStore.getState().toggleFavorit('bayerisch', 'by-001')).toBe(false);
    expect(useStore.getState().isFavorit('bayerisch', 'by-001')).toBe(false);
  });

  it('hält mehrere Favoriten getrennt', () => {
    useStore.getState().toggleFavorit('a', '1');
    useStore.getState().toggleFavorit('b', '2');
    expect(useStore.getState().favoriten).toHaveLength(2);
  });
});

describe('useStore — Lernstand', () => {
  it('setLernstand speichert, getLernstand liest', () => {
    useStore.getState().setLernstand('bayerisch', 'by-001', 2);
    expect(useStore.getState().getLernstand('bayerisch', 'by-001')).toBe(2);
  });

  it('getLernstand liefert 0 für Unbekanntes', () => {
    expect(useStore.getState().getLernstand('x', 'y')).toBe(0);
  });

  it('setLernstand triggert registerStreak (Streak + Aktivität gesetzt)', () => {
    useStore.getState().setLernstand('a', '1', 1);
    expect(useStore.getState().streak.count).toBeGreaterThanOrEqual(1);
    expect(useStore.getState().activityDays.length).toBeGreaterThanOrEqual(1);
  });
});

describe('useStore — Streak-Logik', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('erster Aufruf startet den Streak bei 1', () => {
    vi.setSystemTime(new Date(2026, 0, 15));
    expect(useStore.getState().registerStreak()).toBe(1);
    expect(useStore.getState().streak.count).toBe(1);
  });

  it('zweiter Aufruf am selben Tag ändert den Count nicht', () => {
    vi.setSystemTime(new Date(2026, 0, 15));
    useStore.getState().registerStreak();
    expect(useStore.getState().registerStreak()).toBe(1);
  });

  it('Folgetag erhöht den Streak', () => {
    vi.setSystemTime(new Date(2026, 0, 15));
    useStore.getState().registerStreak();
    vi.setSystemTime(new Date(2026, 0, 16));
    expect(useStore.getState().registerStreak()).toBe(2);
  });

  it('Lücke von mehr als einem Tag setzt den Streak auf 1 zurück', () => {
    vi.setSystemTime(new Date(2026, 0, 15));
    useStore.getState().registerStreak();
    vi.setSystemTime(new Date(2026, 0, 20));
    expect(useStore.getState().registerStreak()).toBe(1);
  });

  it('sammelt eindeutige Aktivitätstage', () => {
    vi.setSystemTime(new Date(2026, 0, 15));
    useStore.getState().registerStreak();
    useStore.getState().registerStreak();
    vi.setSystemTime(new Date(2026, 0, 16));
    useStore.getState().registerStreak();
    expect(useStore.getState().activityDays).toHaveLength(2);
  });
});

describe('useStore — Quiz', () => {
  it('saveQuizResult aktualisiert History und lernStats', () => {
    useStore.getState().saveQuizResult(8, 10, 'bayerisch');
    const st = useStore.getState();
    expect(st.quizHistory).toHaveLength(1);
    expect(st.quizHistory[0]).toMatchObject({ score: 8, total: 10, dialektId: 'bayerisch' });
    expect(st.lernStats).toEqual({ total: 10, korrekt: 8 });
  });

  it('akkumuliert lernStats über mehrere Quizze', () => {
    useStore.getState().saveQuizResult(8, 10, 'a');
    useStore.getState().saveQuizResult(5, 10, 'b');
    expect(useStore.getState().lernStats).toEqual({ total: 20, korrekt: 13 });
  });

  it('deckelt die History bei 50 Einträgen', () => {
    for (let i = 0; i < 55; i++) useStore.getState().saveQuizResult(1, 1, 'x');
    expect(useStore.getState().quizHistory).toHaveLength(50);
  });
});

describe('useStore — abgeleitete Hooks', () => {
  it('useLernStats zählt gelernt/inArbeit/gesamt', () => {
    useStore.getState().setLernstand('a', '1', 3); // gemeistert
    useStore.getState().setLernstand('a', '2', 1); // in Arbeit
    const { result } = renderHook(() => useLernStats());
    expect(result.current.gesamt).toBe(2);
    expect(result.current.gelernt).toBe(1);
    expect(result.current.inArbeit).toBe(1);
  });

  it('useQuizGenauigkeit liefert 0 ohne Daten', () => {
    const { result } = renderHook(() => useQuizGenauigkeit());
    expect(result.current).toBe(0);
  });

  it('useQuizGenauigkeit liefert gerundete Prozent mit Daten', () => {
    useStore.getState().saveQuizResult(8, 10, 'x');
    const { result } = renderHook(() => useQuizGenauigkeit());
    expect(result.current).toBe(80);
  });
});
