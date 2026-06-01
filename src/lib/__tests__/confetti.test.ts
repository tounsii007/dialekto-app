import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

import confetti from 'canvas-confetti';
import { celebrate, sideCannons } from '../confetti';

const confettiMock = vi.mocked(confetti);

describe('celebrate', () => {
  beforeEach(() => confettiMock.mockClear());

  it('feuert mehrere Salven (medium per Default)', () => {
    celebrate();
    expect(confettiMock.mock.calls.length).toBe(5);
  });

  it('akzeptiert small, medium und big', () => {
    celebrate('small');
    celebrate('medium');
    celebrate('big');
    expect(confettiMock).toHaveBeenCalled();
    const opts = confettiMock.mock.calls[0][0];
    expect(opts).toHaveProperty('particleCount');
    expect(opts).toHaveProperty('colors');
  });
});

describe('sideCannons', () => {
  beforeEach(() => confettiMock.mockClear());
  afterEach(() => vi.restoreAllMocks());

  it('feuert von beiden Seiten und plant via requestAnimationFrame', () => {
    const raf = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation(() => 0 as unknown as number);
    sideCannons();
    // Erster Frame feuert zwei Kanonen (links + rechts)
    expect(confettiMock.mock.calls.length).toBeGreaterThanOrEqual(2);
    expect(raf).toHaveBeenCalled();
  });

  it('stoppt nach Ablauf der Zeit (kein weiterer Frame)', () => {
    vi.useFakeTimers();
    try {
      const raf = vi
        .spyOn(window, 'requestAnimationFrame')
        .mockImplementation(() => 0 as unknown as number);
      vi.setSystemTime(new Date(2026, 0, 1, 0, 0, 0));
      // Zeit über das 1000ms-Ende hinaus → if (Date.now() < end) ist false
      const realNow = Date.now;
      let calls = 0;
      vi.spyOn(Date, 'now').mockImplementation(() => {
        calls += 1;
        // erster Aufruf (end-Berechnung) = t0, danach weit in der Zukunft
        return calls === 1 ? 0 : 10_000;
      });
      sideCannons();
      expect(raf).not.toHaveBeenCalled();
      Date.now = realNow;
    } finally {
      vi.useRealTimers();
    }
  });
});
