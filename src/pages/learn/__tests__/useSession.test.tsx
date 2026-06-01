import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useSession } from '../useSession';
import { useStore } from '../../../store/useStore';

const wrapper = ({ children }: { children: ReactNode }) => <MemoryRouter>{children}</MemoryRouter>;

beforeEach(() => {
  useStore.setState({
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
  });
});

describe('useSession', () => {
  it('startet ohne aktive Session', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    expect(result.current.session).toBeNull();
  });

  it('startSession baut Karten mit Titel und idx=0', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('bayerisch'));
    expect(result.current.session).not.toBeNull();
    expect(result.current.session!.title).toBe('Bayerisch');
    expect(result.current.session!.cards.length).toBeGreaterThan(0);
    expect(result.current.session!.idx).toBe(0);
  });

  it('startSession mit unbekannter Quelle bleibt null', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('gibtsnicht'));
    expect(result.current.session).toBeNull();
  });

  it('flip schaltet die Kartenrückseite um', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('bayerisch'));
    act(() => result.current.flip());
    expect(result.current.session!.flipped).toBe(true);
  });

  it('rate erhöht idx, zählt die Bewertung und setzt den Lernstand', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('bayerisch'));
    const first = result.current.session!.cards[0];
    act(() => result.current.rate(3));
    expect(result.current.session!.idx).toBe(1);
    expect(result.current.session!.rated.easy).toBe(1);
    expect(useStore.getState().getLernstand(first.dialektId, first.id)).toBe(3);
  });

  it('prev geht zurück, aber nicht unter 0', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('bayerisch'));
    act(() => result.current.rate(2));
    act(() => result.current.prev());
    expect(result.current.session!.idx).toBe(0);
    act(() => result.current.prev());
    expect(result.current.session!.idx).toBe(0);
  });

  it('reset beendet die Session', () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    act(() => result.current.startSession('bayerisch'));
    act(() => result.current.reset());
    expect(result.current.session).toBeNull();
  });
});
