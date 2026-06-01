import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useHomeStats } from '../useHomeStats';
import { useStore } from '../../../store/useStore';

beforeEach(() => {
  useStore.setState({
    favoriten: [],
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
    quizHistory: [],
    lernStats: { total: 0, korrekt: 0 },
  });
});

describe('useHomeStats', () => {
  it('liefert Nullwerte im frischen Zustand', () => {
    const { result } = renderHook(() => useHomeStats());
    expect(result.current.gelernt).toBe(0);
    expect(result.current.favoritenCount).toBe(0);
    expect(result.current.quizCount).toBe(0);
    expect(result.current.quizAccuracy).toBe(0);
    expect(result.current.unlockedAchievements).toBe(0);
    expect(result.current.totalAchievements).toBeGreaterThan(0);
  });

  it('aggregiert gelernt, Favoriten, Quiz-Anzahl und -Genauigkeit', () => {
    useStore.getState().setLernstand('a', '1', 3);
    useStore.getState().toggleFavorit('b', '2');
    useStore.getState().saveQuizResult(8, 10, 'x');
    const { result } = renderHook(() => useHomeStats());
    expect(result.current.gelernt).toBe(1);
    expect(result.current.favoritenCount).toBe(1);
    expect(result.current.quizCount).toBe(1);
    expect(result.current.quizAccuracy).toBe(80);
  });

  it('schaltet mindestens ein Achievement frei nach erstem gelernten Ausdruck', () => {
    useStore.getState().setLernstand('a', '1', 3);
    const { result } = renderHook(() => useHomeStats());
    expect(result.current.unlockedAchievements).toBeGreaterThanOrEqual(1);
  });
});
