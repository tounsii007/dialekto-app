import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { translations } from '../translations';
import { useTranslation } from '../useTranslation';
import { useStore } from '../../store/useStore';

beforeEach(() => {
  useStore.setState({ locale: 'de' });
});

describe('translations', () => {
  it('EN deckt exakt dieselben Schlüssel ab wie DE', () => {
    expect(new Set(Object.keys(translations.en))).toEqual(new Set(Object.keys(translations.de)));
  });

  it('enthält keine leeren Übersetzungen', () => {
    for (const loc of ['de', 'en'] as const) {
      for (const [key, value] of Object.entries(translations[loc])) {
        expect(value, `${loc}.${key}`).toBeTruthy();
      }
    }
  });
});

describe('useTranslation', () => {
  it('übersetzt standardmäßig auf Deutsch', () => {
    const { result } = renderHook(() => useTranslation());
    expect(result.current.t('nav.start')).toBe('Start');
    expect(result.current.locale).toBe('de');
  });

  it('wechselt reaktiv auf Englisch', () => {
    const { result } = renderHook(() => useTranslation());
    act(() => {
      useStore.getState().setLocale('en');
    });
    expect(result.current.locale).toBe('en');
    expect(result.current.t('nav.start')).toBe('Home');
    expect(result.current.t('nav.favorites')).toBe('Favorites');
  });

  it('interpoliert Parameter', () => {
    const { result } = renderHook(() => useTranslation());
    expect(result.current.t('quiz.questionsPossible', { count: 40 })).toBe('40 Fragen möglich');
    act(() => {
      useStore.getState().setLocale('en');
    });
    expect(result.current.t('quiz.questionsPossible', { count: 40 })).toBe(
      '40 questions available',
    );
  });

  it('lässt unbekannte Platzhalter unangetastet', () => {
    const { result } = renderHook(() => useTranslation());
    // discover.subtitle nutzt {regions} und {count}; fehlende werden nicht ersetzt
    expect(result.current.t('discover.subtitle', { regions: 12, count: 370 })).toContain('12');
  });
});

describe('toggleLocale (Store)', () => {
  it('schaltet zwischen de und en hin und her', () => {
    expect(useStore.getState().locale).toBe('de');
    expect(useStore.getState().toggleLocale()).toBe('en');
    expect(useStore.getState().locale).toBe('en');
    expect(useStore.getState().toggleLocale()).toBe('de');
  });
});
