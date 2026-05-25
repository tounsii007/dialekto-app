import { describe, it, expect } from 'vitest';
import { ACHIEVEMENTS, getAchievementState, type AchievementInput } from '../achievements';

const empty: AchievementInput = {
  gelernt: 0,
  favoriten: 0,
  streak: 0,
  quizAccuracy: 0,
  quizCount: 0,
  distinctDialekte: 0,
};

const fullyMastered: AchievementInput = {
  gelernt: 250,
  favoriten: 20,
  streak: 10,
  quizAccuracy: 95,
  quizCount: 20,
  distinctDialekte: 8,
};

describe('ACHIEVEMENTS catalog', () => {
  it('has unique ids', () => {
    const ids = ACHIEVEMENTS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every entry has a title, desc, icon, and gradient pair', () => {
    for (const a of ACHIEVEMENTS) {
      expect(a.title).toBeTruthy();
      expect(a.desc).toBeTruthy();
      expect(a.icon).toBeTruthy();
      expect(a.gradient).toHaveLength(2);
      expect(a.gradient[0]).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(a.gradient[1]).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });
});

describe('getAchievementState — empty input', () => {
  const state = getAchievementState(empty);

  it('returns one entry per achievement', () => {
    expect(state).toHaveLength(ACHIEVEMENTS.length);
  });

  it('marks every achievement as locked', () => {
    for (const a of state) {
      expect(a.unlocked).toBe(false);
    }
  });

  it('progress is 0 for every achievement', () => {
    for (const a of state) {
      expect(a.progress).toBe(0);
    }
  });
});

describe('getAchievementState — fully mastered input', () => {
  const state = getAchievementState(fullyMastered);

  it('marks every achievement as unlocked', () => {
    for (const a of state) {
      expect(a.unlocked).toBe(true);
    }
  });

  it('clamps progress at 1 even when value exceeds goal', () => {
    // gelernt = 250 with the 200-goal star_collector should still be 1.0
    for (const a of state) {
      expect(a.progress).toBeLessThanOrEqual(1);
      expect(a.progress).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('getAchievementState — partial progress', () => {
  it('reports linear progress for count-based achievements', () => {
    const halfway = { ...empty, gelernt: 50 };
    const state = getAchievementState(halfway);

    const hundredWords = state.find((a) => a.id === 'hundred-words');
    expect(hundredWords).toBeDefined();
    expect(hundredWords?.unlocked).toBe(false);
    expect(hundredWords?.progress).toBeCloseTo(0.5);
  });

  it('sharpshooter requires both quizAccuracy >= 80 AND quizCount >= 3', () => {
    // 90% accuracy but only 1 quiz — should be locked with 0 progress
    const oneShot = { ...empty, quizAccuracy: 90, quizCount: 1 };
    const state = getAchievementState(oneShot);
    const sharp = state.find((a) => a.id === 'sharpshooter');
    expect(sharp?.unlocked).toBe(false);
    expect(sharp?.progress).toBe(0);

    // 90% accuracy and 5 quizzes — should be unlocked
    const enough = { ...empty, quizAccuracy: 90, quizCount: 5 };
    const sharpEnough = getAchievementState(enough).find((a) => a.id === 'sharpshooter');
    expect(sharpEnough?.unlocked).toBe(true);
    expect(sharpEnough?.progress).toBe(1);
  });
});
