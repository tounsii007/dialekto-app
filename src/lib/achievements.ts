import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BookOpen,
  Brain,
  Compass,
  Flame,
  Heart,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  gradient: [string, string];
  /** Returns true when the achievement is unlocked. */
  check: (s: AchievementInput) => boolean;
  /** Optional 0..1 progress for "in progress" UI. */
  progress?: (s: AchievementInput) => number;
}

export interface AchievementInput {
  gelernt: number;
  favoriten: number;
  streak: number;
  /** 0..100 */
  quizAccuracy: number;
  quizCount: number;
  /** Number of dialects with ≥ 1 learned expression. */
  distinctDialekte: number;
}

type CountField = 'gelernt' | 'favoriten' | 'streak' | 'quizCount' | 'distinctDialekte';

const clamp01 = (n: number): number => Math.min(Math.max(n, 0), 1);

/**
 * Factory for the most common achievement shape: unlock when a single
 * numeric field of the input reaches a goal, with linear progress until then.
 *
 * Eliminates ~20 lines of near-duplicate `check` + `progress` callbacks per
 * count-based achievement.
 */
const countAchievement = (
  base: Omit<Achievement, 'check' | 'progress'>,
  field: CountField,
  goal: number,
): Achievement => ({
  ...base,
  check: (s) => s[field] >= goal,
  progress: (s) => clamp01(s[field] / goal),
});

export const ACHIEVEMENTS: Achievement[] = [
  countAchievement(
    {
      id: 'first-step',
      title: 'Erste Schritte',
      desc: 'Markiere deinen ersten Ausdruck als gelernt.',
      icon: Sparkles,
      gradient: ['#a78bfa', '#ec4899'],
    },
    'gelernt',
    1,
  ),
  countAchievement(
    {
      id: 'curious-mind',
      title: 'Neugierig',
      desc: 'Lerne 10 Ausdrücke.',
      icon: BookOpen,
      gradient: ['#06d6a0', '#1b9aaa'],
    },
    'gelernt',
    10,
  ),
  countAchievement(
    {
      id: 'fifty-words',
      title: 'Halbgott der Mundart',
      desc: 'Lerne 50 Ausdrücke.',
      icon: Brain,
      gradient: ['#fb5607', '#ffbe0b'],
    },
    'gelernt',
    50,
  ),
  countAchievement(
    {
      id: 'hundred-words',
      title: 'Sprachgenie',
      desc: 'Lerne 100 Ausdrücke.',
      icon: Trophy,
      gradient: ['#f72585', '#7209b7'],
    },
    'gelernt',
    100,
  ),
  countAchievement(
    {
      id: 'three-day-streak',
      title: '3 Tage Streak',
      desc: 'Lerne 3 Tage in Folge.',
      icon: Flame,
      gradient: ['#ff7a59', '#ff006e'],
    },
    'streak',
    3,
  ),
  countAchievement(
    {
      id: 'seven-day-streak',
      title: 'Wochen-Streak',
      desc: 'Lerne 7 Tage in Folge.',
      icon: Flame,
      gradient: ['#ff006e', '#fb5607'],
    },
    'streak',
    7,
  ),
  countAchievement(
    {
      id: 'all-regions',
      title: 'Quer durch DACH',
      desc: 'Lerne in 5 verschiedenen Dialekten.',
      icon: Compass,
      gradient: ['#3a86ff', '#8338ec'],
    },
    'distinctDialekte',
    5,
  ),
  countAchievement(
    {
      id: 'quiz-master',
      title: 'Quizmeister',
      desc: 'Schließe 10 Quizze ab.',
      icon: Target,
      gradient: ['#06d6a0', '#118ab2'],
    },
    'quizCount',
    10,
  ),
  {
    // Two-criterion check (≥ 80% accuracy AND ≥ 3 quizzes) — doesn't fit
    // the single-field factory.
    id: 'sharpshooter',
    title: 'Treffsicher',
    desc: 'Erreiche 80% Quiz-Genauigkeit.',
    icon: Award,
    gradient: ['#ffd60a', '#fb5607'],
    check: (s) => s.quizAccuracy >= 80 && s.quizCount >= 3,
    progress: (s) => (s.quizCount >= 3 ? clamp01(s.quizAccuracy / 80) : 0),
  },
  countAchievement(
    {
      id: 'fan-club',
      title: 'Sammler',
      desc: 'Speichere 10 Favoriten.',
      icon: Heart,
      gradient: ['#ff006e', '#9d4edd'],
    },
    'favoriten',
    10,
  ),
  countAchievement(
    {
      id: 'star-collector',
      title: 'Ausdrucks-Star',
      desc: 'Lerne 200 Ausdrücke.',
      icon: Star,
      gradient: ['#f72585', '#480ca8'],
    },
    'gelernt',
    200,
  ),
];

export function getAchievementState(input: AchievementInput) {
  return ACHIEVEMENTS.map((a) => {
    const unlocked = a.check(input);
    return {
      ...a,
      unlocked,
      progress: a.progress ? a.progress(input) : unlocked ? 1 : 0,
    };
  });
}
