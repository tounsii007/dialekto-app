import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { speak } from '../lib/utils';
import { useTheme } from '../hooks/useTheme';
import { useStore } from '../store/useStore';
import { useSession } from '../pages/learn/useSession';

const wrapper = ({ children }: { children: ReactNode }) => <MemoryRouter>{children}</MemoryRouter>;

describe('speak — fehlende Web-Speech-API', () => {
  it('liefert false, wenn speechSynthesis gar nicht im window existiert', () => {
    const desc = Object.getOwnPropertyDescriptor(window, 'speechSynthesis');
    // @ts-expect-error — Property zu Testzwecken entfernen
    delete window.speechSynthesis;
    expect(speak('hallo')).toBe(false);
    if (desc) Object.defineProperty(window, 'speechSynthesis', desc);
  });
});

describe('registerStreak — Clock-Skew (Datum rückwärts)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useStore.setState({ streak: { count: 5, lastDay: '2026-1-20' }, activityDays: [] });
  });
  afterEach(() => vi.useRealTimers());

  it('setzt den Streak nicht zurück, wenn die Uhr rückwärts läuft', () => {
    vi.setSystemTime(new Date(2026, 0, 18)); // 2 Tage vor lastDay → negativer Diff
    const count = useStore.getState().registerStreak();
    expect(count).toBe(5); // Math.max(streak.count, 1)
  });
});

describe('useTheme — auto folgt System-Wechsel', () => {
  afterEach(() => vi.restoreAllMocks());

  it('toggelt die dark-Klasse, wenn sich prefers-color-scheme ändert', () => {
    const listeners: Array<() => void> = [];
    const mql = {
      matches: false,
      media: '(prefers-color-scheme: dark)',
      onchange: null,
      addEventListener: (_: string, cb: () => void) => listeners.push(cb),
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    };
    vi.spyOn(window, 'matchMedia').mockReturnValue(mql as unknown as MediaQueryList);
    document.documentElement.classList.remove('dark');
    useStore.setState({ theme: 'auto' });

    renderHook(() => useTheme());
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // System wechselt auf dunkel → registrierter Handler feuert
    mql.matches = true;
    act(() => listeners.forEach((cb) => cb()));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});

describe('useSession — Quelle "all" + schwere Bewertung', () => {
  beforeEach(() => {
    useStore.setState({
      gelernt: {},
      streak: { count: 0, lastDay: null },
      activityDays: [],
    });
  });

  it('startet über alle Dialekte und zählt eine "hard"-Bewertung', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('all'));
    expect(result.current.session?.title).toBe('Alle Dialekte');
    expect(result.current.session!.cards.length).toBeGreaterThan(50);
    act(() => result.current.rate(1));
    expect(result.current.session!.rated.hard).toBe(1);
  });
});
