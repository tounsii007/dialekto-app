import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';
import { renderHook, fireEvent } from '@testing-library/react';
import { useLearnKeyboard } from '../useLearnKeyboard';
import type { Rating, Session } from '../types';

function makeSession(over: Partial<Session> = {}): Session {
  return {
    source: 'bayerisch',
    title: 'Bayerisch',
    cards: [
      {
        id: 'a',
        ausdruck: 'x',
        hochdeutsch: 'y',
        bedeutung: 'z',
        kategorie: 'alltag',
        schwierigkeit: 1,
        dialektId: 'bayerisch',
        dialektName: 'Bayerisch',
        dialektFlag: '🥨',
        dialektFarbe: '#000',
        dialektGradient: ['#000', '#111'],
      },
    ],
    idx: 0,
    flipped: false,
    rated: { easy: 0, med: 0, hard: 0 },
    ...over,
  };
}

describe('useLearnKeyboard', () => {
  let flip: Mock<() => void>;
  let prev: Mock<() => void>;
  let rate: Mock<(stand: Rating) => void>;

  beforeEach(() => {
    flip = vi.fn<() => void>();
    prev = vi.fn<() => void>();
    rate = vi.fn<(stand: Rating) => void>();
  });

  it('tut nichts ohne Session', () => {
    renderHook(() => useLearnKeyboard({ session: null, flip, prev, rate }));
    fireEvent.keyDown(window, { key: ' ' });
    expect(flip).not.toHaveBeenCalled();
  });

  it('Leertaste flippt die Karte', () => {
    renderHook(() => useLearnKeyboard({ session: makeSession(), flip, prev, rate }));
    fireEvent.keyDown(window, { key: ' ' });
    expect(flip).toHaveBeenCalledTimes(1);
  });

  it('ArrowLeft geht zurück', () => {
    renderHook(() => useLearnKeyboard({ session: makeSession(), flip, prev, rate }));
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(prev).toHaveBeenCalledTimes(1);
  });

  it('ArrowRight bewertet nur, wenn aufgedeckt', () => {
    const { rerender } = renderHook(({ s }) => useLearnKeyboard({ session: s, flip, prev, rate }), {
      initialProps: { s: makeSession({ flipped: false }) },
    });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(rate).not.toHaveBeenCalled();
    rerender({ s: makeSession({ flipped: true }) });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(rate).toHaveBeenCalledWith(3);
  });

  it('Tasten 1/2/3 bewerten entsprechend', () => {
    renderHook(() => useLearnKeyboard({ session: makeSession(), flip, prev, rate }));
    fireEvent.keyDown(window, { key: '1' });
    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: '3' });
    expect(rate).toHaveBeenNthCalledWith(1, 1);
    expect(rate).toHaveBeenNthCalledWith(2, 2);
    expect(rate).toHaveBeenNthCalledWith(3, 3);
  });

  it('ignoriert Tasten in Eingabefeldern', () => {
    renderHook(() => useLearnKeyboard({ session: makeSession(), flip, prev, rate }));
    const input = document.createElement('input');
    document.body.appendChild(input);
    fireEvent.keyDown(input, { key: ' ' });
    expect(flip).not.toHaveBeenCalled();
    input.remove();
  });

  it('tut nichts, wenn der Stapel durch ist', () => {
    renderHook(() => useLearnKeyboard({ session: makeSession({ idx: 5 }), flip, prev, rate }));
    fireEvent.keyDown(window, { key: '1' });
    expect(rate).not.toHaveBeenCalled();
  });
});
