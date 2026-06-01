import { describe, it, expect, vi, afterEach } from 'vitest';
import { cn, normalize, shuffle, pickSeeded, getDailySeed, speak } from '../utils';

describe('cn', () => {
  it('filtert falsy Werte und verbindet mit Leerzeichen', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b');
  });
  it('liefert leeren String ohne Argumente', () => {
    expect(cn()).toBe('');
  });
});

describe('normalize', () => {
  it('wandelt in Kleinbuchstaben', () => expect(normalize('ABC')).toBe('abc'));
  it('entfernt diakritische Zeichen', () => expect(normalize('Café')).toBe('cafe'));
  it('wandelt ß in ss', () => expect(normalize('Straße')).toBe('strasse'));
  it('reduziert Umlaute auf den Basisbuchstaben', () => expect(normalize('Müller')).toBe('muller'));
});

describe('shuffle', () => {
  it('behält alle Elemente (Permutation)', () => {
    const arr = [1, 2, 3, 4, 5];
    const out = shuffle(arr, () => 0.5);
    expect([...out].sort((a, b) => a - b)).toEqual(arr);
  });
  it('mutiert das Original nicht', () => {
    const arr = [1, 2, 3];
    shuffle(arr, () => 0.1);
    expect(arr).toEqual([1, 2, 3]);
  });
  it('ist deterministisch bei identischer RNG', () => {
    expect(shuffle([1, 2, 3, 4], () => 0.42)).toEqual(shuffle([1, 2, 3, 4], () => 0.42));
  });
});

describe('pickSeeded', () => {
  it('liefert null bei leerem Array', () => expect(pickSeeded([], 1)).toBeNull());
  it('ist deterministisch für denselben Seed', () => {
    const arr = ['a', 'b', 'c', 'd', 'e'];
    expect(pickSeeded(arr, 123)).toBe(pickSeeded(arr, 123));
  });
  it('liefert ein Element aus dem Array', () => {
    const arr = ['a', 'b', 'c'];
    expect(arr).toContain(pickSeeded(arr, 7));
  });
});

describe('getDailySeed', () => {
  afterEach(() => vi.useRealTimers());
  it('ist eine positive Zahl', () => {
    expect(getDailySeed()).toBeGreaterThan(0);
  });
  it('unterscheidet sich von Tag zu Tag', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1));
    const a = getDailySeed();
    vi.setSystemTime(new Date(2026, 0, 2));
    expect(getDailySeed()).not.toBe(a);
  });
});

describe('speak', () => {
  afterEach(() => {
    delete (globalThis as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance;
  });

  it('liefert false, wenn speechSynthesis fehlt', () => {
    const orig = Object.getOwnPropertyDescriptor(window, 'speechSynthesis');
    Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
    expect(speak('hallo')).toBe(false);
    if (orig) Object.defineProperty(window, 'speechSynthesis', orig);
  });

  it('nutzt speechSynthesis, wenn vorhanden', () => {
    const speakFn = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      value: { cancel: vi.fn(), speak: speakFn },
      configurable: true,
    });
    (globalThis as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance = class {
      lang = '';
      rate = 0;
      pitch = 0;
      constructor(public text: string) {}
    };
    expect(speak('hallo', 'de-DE')).toBe(true);
    expect(speakFn).toHaveBeenCalledTimes(1);
  });
});
