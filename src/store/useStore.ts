import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';

export type Theme = 'light' | 'dark' | 'auto';
export type Locale = 'de' | 'en';
export type Lernstand = 0 | 1 | 2 | 3;

const MASTERED_STAND: Lernstand = 3;
const MAX_ACTIVITY_DAYS = 365;
const MAX_QUIZ_HISTORY = 50;
const MS_PER_DAY = 86_400_000;
const PERSIST_NAME = 'dialekto-state-v3';

interface QuizResult {
  score: number;
  total: number;
  dialektId: string;
  date: number;
}

interface State {
  theme: Theme;
  locale: Locale;
  /** Stored as `${dialektId}.${ausdruckId}` */
  favoriten: string[];
  gelernt: Record<string, { stand: Lernstand; last: number }>;
  streak: { count: number; lastDay: string | null };
  /** ISO-keyed days the user was active. Rolling window of MAX_ACTIVITY_DAYS. */
  activityDays: string[];
  quizHistory: QuizResult[];
  lernStats: { total: number; korrekt: number };

  setTheme: (t: Theme) => void;
  cycleTheme: () => Theme;
  setLocale: (l: Locale) => void;
  toggleLocale: () => Locale;
  toggleFavorit: (dialektId: string, ausdruckId: string) => boolean;
  isFavorit: (dialektId: string, ausdruckId: string) => boolean;
  setLernstand: (dialektId: string, ausdruckId: string, stand: Lernstand) => void;
  getLernstand: (dialektId: string, ausdruckId: string) => Lernstand;
  registerStreak: () => number;
  saveQuizResult: (score: number, total: number, dialektId: string) => void;
}

const todayKey = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const daysBetween = (from: string | null, to: string): number => {
  if (!from) return Infinity;
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  const fromMs = new Date(fy, fm - 1, fd).getTime();
  const toMs = new Date(ty, tm - 1, td).getTime();
  return Math.round((toMs - fromMs) / MS_PER_DAY);
};

const expressionKey = (dialektId: string, ausdruckId: string): string =>
  `${dialektId}.${ausdruckId}`;

const nextTheme = (current: Theme): Theme => {
  if (current === 'light') return 'dark';
  if (current === 'dark') return 'auto';
  return 'light';
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      theme: 'auto',
      locale: 'de',
      favoriten: [],
      gelernt: {},
      streak: { count: 0, lastDay: null },
      activityDays: [],
      quizHistory: [],
      lernStats: { total: 0, korrekt: 0 },

      setTheme: (t) => set({ theme: t }),

      cycleTheme: () => {
        const next = nextTheme(get().theme);
        set({ theme: next });
        return next;
      },

      setLocale: (l) => set({ locale: l }),

      toggleLocale: () => {
        const next = get().locale === 'de' ? 'en' : 'de';
        set({ locale: next });
        return next;
      },

      toggleFavorit: (dialektId, ausdruckId) => {
        const key = expressionKey(dialektId, ausdruckId);
        const current = get().favoriten;
        const isCurrentlyFavorit = current.includes(key);
        set({
          favoriten: isCurrentlyFavorit ? current.filter((k) => k !== key) : [...current, key],
        });
        return !isCurrentlyFavorit;
      },

      isFavorit: (dialektId, ausdruckId) =>
        get().favoriten.includes(expressionKey(dialektId, ausdruckId)),

      setLernstand: (dialektId, ausdruckId, stand) => {
        const key = expressionKey(dialektId, ausdruckId);
        set({
          gelernt: { ...get().gelernt, [key]: { stand, last: Date.now() } },
        });
        get().registerStreak();
      },

      getLernstand: (dialektId, ausdruckId) =>
        get().gelernt[expressionKey(dialektId, ausdruckId)]?.stand ?? 0,

      registerStreak: () => {
        const today = todayKey();
        const { streak, activityDays } = get();

        const updatedDays = activityDays.includes(today)
          ? activityDays
          : [...activityDays, today].slice(-MAX_ACTIVITY_DAYS);

        // Already counted today — nothing to update except the activity ledger.
        if (streak.lastDay === today) {
          set({ activityDays: updatedDays });
          return streak.count;
        }

        const diff = daysBetween(streak.lastDay, today);
        let nextCount: number;
        if (diff === 1) {
          nextCount = streak.count + 1;
        } else if (diff > 1) {
          // gap or first-ever interaction (lastDay null → diff Infinity hits this)
          nextCount = 1;
        } else {
          // Negative diff would only happen with clock skew — keep current
          // streak rather than resetting on a phantom "yesterday".
          nextCount = Math.max(streak.count, 1);
        }

        set({
          streak: { count: nextCount, lastDay: today },
          activityDays: updatedDays,
        });
        return nextCount;
      },

      saveQuizResult: (score, total, dialektId) => {
        const { quizHistory, lernStats } = get();
        const updatedHistory = [
          ...quizHistory,
          { score, total, dialektId, date: Date.now() },
        ].slice(-MAX_QUIZ_HISTORY);

        set({
          quizHistory: updatedHistory,
          lernStats: {
            total: lernStats.total + total,
            korrekt: lernStats.korrekt + score,
          },
        });
      },
    }),
    { name: PERSIST_NAME },
  ),
);

export function useLernStats() {
  return useStore(
    useShallow((s) => {
      const entries = Object.values(s.gelernt);
      const gelernt = entries.filter((e) => e.stand >= MASTERED_STAND).length;
      const inArbeit = entries.filter((e) => e.stand > 0 && e.stand < MASTERED_STAND).length;
      return { gelernt, inArbeit, gesamt: entries.length };
    }),
  );
}

export function useQuizGenauigkeit(): number {
  return useStore((s) => {
    if (s.lernStats.total === 0) return 0;
    return Math.round((s.lernStats.korrekt / s.lernStats.total) * 100);
  });
}
