import type { LucideIcon } from 'lucide-react';
import { Award, BookOpen, Brain, Compass, Flame, Heart, Sparkles, Star, Target, Trophy } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  gradient: [string, string];
  /** Check function – returns true wenn freigeschaltet */
  check: (s: AchievementInput) => boolean;
  /** Optional progress 0..1 für „in Arbeit" Anzeige */
  progress?: (s: AchievementInput) => number;
}

export interface AchievementInput {
  gelernt: number;          // anzahl gelernter Ausdrücke
  favoriten: number;
  streak: number;
  quizAccuracy: number;     // 0..100
  quizCount: number;        // Anzahl absolvierter Quizze
  distinctDialekte: number; // Anzahl Dialekte mit ≥1 gelerntem Ausdruck
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    title: 'Erste Schritte',
    desc: 'Markiere deinen ersten Ausdruck als gelernt.',
    icon: Sparkles,
    gradient: ['#a78bfa', '#ec4899'],
    check: (s) => s.gelernt >= 1,
    progress: (s) => Math.min(s.gelernt / 1, 1)
  },
  {
    id: 'curious-mind',
    title: 'Neugierig',
    desc: 'Lerne 10 Ausdrücke.',
    icon: BookOpen,
    gradient: ['#06d6a0', '#1b9aaa'],
    check: (s) => s.gelernt >= 10,
    progress: (s) => Math.min(s.gelernt / 10, 1)
  },
  {
    id: 'fifty-words',
    title: 'Halbgott der Mundart',
    desc: 'Lerne 50 Ausdrücke.',
    icon: Brain,
    gradient: ['#fb5607', '#ffbe0b'],
    check: (s) => s.gelernt >= 50,
    progress: (s) => Math.min(s.gelernt / 50, 1)
  },
  {
    id: 'hundred-words',
    title: 'Sprachgenie',
    desc: 'Lerne 100 Ausdrücke.',
    icon: Trophy,
    gradient: ['#f72585', '#7209b7'],
    check: (s) => s.gelernt >= 100,
    progress: (s) => Math.min(s.gelernt / 100, 1)
  },
  {
    id: 'three-day-streak',
    title: '3 Tage Streak',
    desc: 'Lerne 3 Tage in Folge.',
    icon: Flame,
    gradient: ['#ff7a59', '#ff006e'],
    check: (s) => s.streak >= 3,
    progress: (s) => Math.min(s.streak / 3, 1)
  },
  {
    id: 'seven-day-streak',
    title: 'Wochen-Streak',
    desc: 'Lerne 7 Tage in Folge.',
    icon: Flame,
    gradient: ['#ff006e', '#fb5607'],
    check: (s) => s.streak >= 7,
    progress: (s) => Math.min(s.streak / 7, 1)
  },
  {
    id: 'all-regions',
    title: 'Quer durch DACH',
    desc: 'Lerne in 5 verschiedenen Dialekten.',
    icon: Compass,
    gradient: ['#3a86ff', '#8338ec'],
    check: (s) => s.distinctDialekte >= 5,
    progress: (s) => Math.min(s.distinctDialekte / 5, 1)
  },
  {
    id: 'quiz-master',
    title: 'Quizmeister',
    desc: 'Schließe 10 Quizze ab.',
    icon: Target,
    gradient: ['#06d6a0', '#118ab2'],
    check: (s) => s.quizCount >= 10,
    progress: (s) => Math.min(s.quizCount / 10, 1)
  },
  {
    id: 'sharpshooter',
    title: 'Treffsicher',
    desc: 'Erreiche 80% Quiz-Genauigkeit.',
    icon: Award,
    gradient: ['#ffd60a', '#fb5607'],
    check: (s) => s.quizAccuracy >= 80 && s.quizCount >= 3,
    progress: (s) => s.quizCount >= 3 ? Math.min(s.quizAccuracy / 80, 1) : 0
  },
  {
    id: 'fan-club',
    title: 'Sammler',
    desc: 'Speichere 10 Favoriten.',
    icon: Heart,
    gradient: ['#ff006e', '#9d4edd'],
    check: (s) => s.favoriten >= 10,
    progress: (s) => Math.min(s.favoriten / 10, 1)
  },
  {
    id: 'star-collector',
    title: 'Ausdrucks-Star',
    desc: 'Lerne 200 Ausdrücke.',
    icon: Star,
    gradient: ['#f72585', '#480ca8'],
    check: (s) => s.gelernt >= 200,
    progress: (s) => Math.min(s.gelernt / 200, 1)
  }
];

export function getAchievementState(input: AchievementInput) {
  return ACHIEVEMENTS.map((a) => ({
    ...a,
    unlocked: a.check(input),
    progress: a.progress ? a.progress(input) : (a.check(input) ? 1 : 0)
  }));
}
