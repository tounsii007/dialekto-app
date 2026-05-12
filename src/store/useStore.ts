import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';

export type Theme = 'light' | 'dark' | 'auto';

interface QuizResult {
  score: number;
  total: number;
  dialektId: string;
  date: number;
}

interface State {
  theme: Theme;
  favoriten: string[]; // "dialektId.ausdruckId"
  gelernt: Record<string, { stand: 0 | 1 | 2 | 3; last: number }>;
  streak: { count: number; lastDay: string | null };
  activityDays: string[]; // ISO-Daten aktiver Tage
  quizHistory: QuizResult[];
  lernStats: { total: number; korrekt: number };

  setTheme: (t: Theme) => void;
  cycleTheme: () => Theme;
  toggleFavorit: (dialektId: string, ausdruckId: string) => boolean;
  isFavorit: (dialektId: string, ausdruckId: string) => boolean;
  setLernstand: (dialektId: string, ausdruckId: string, stand: 0 | 1 | 2 | 3) => void;
  getLernstand: (dialektId: string, ausdruckId: string) => number;
  registerStreak: () => number;
  saveQuizResult: (score: number, total: number, dialektId: string) => void;
}

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
const dayDiff = (a: string | null, b: string) => {
  if (!a) return Infinity;
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((+new Date(by, bm - 1, bd) - +new Date(ay, am - 1, ad)) / 86400000);
};
const favKey = (d: string, a: string) => `${d}.${a}`;

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      theme: 'auto',
      favoriten: [],
      gelernt: {},
      streak: { count: 0, lastDay: null },
      activityDays: [],
      quizHistory: [],
      lernStats: { total: 0, korrekt: 0 },

      setTheme: (t) => set({ theme: t }),
      cycleTheme: () => {
        const cur = get().theme;
        const next: Theme = cur === 'light' ? 'dark' : cur === 'dark' ? 'auto' : 'light';
        set({ theme: next });
        return next;
      },

      toggleFavorit: (d, a) => {
        const k = favKey(d, a);
        const cur = get().favoriten;
        const i = cur.indexOf(k);
        if (i >= 0) {
          set({ favoriten: cur.filter((x) => x !== k) });
          return false;
        }
        set({ favoriten: [...cur, k] });
        return true;
      },
      isFavorit: (d, a) => get().favoriten.includes(favKey(d, a)),

      setLernstand: (d, a, stand) => {
        const k = favKey(d, a);
        set({ gelernt: { ...get().gelernt, [k]: { stand, last: Date.now() } } });
        get().registerStreak();
      },
      getLernstand: (d, a) => get().gelernt[favKey(d, a)]?.stand ?? 0,

      registerStreak: () => {
        const today = todayKey();
        const s = get().streak;
        const days = get().activityDays;
        const updatedDays = days.includes(today) ? days : [...days, today].slice(-365);
        if (s.lastDay === today) {
          set({ activityDays: updatedDays });
          return s.count;
        }
        const diff = dayDiff(s.lastDay, today);
        let count = s.count;
        if (diff === 1) count++;
        else if (diff > 1) count = 1;
        else count = count || 1;
        set({ streak: { count, lastDay: today }, activityDays: updatedDays });
        return count;
      },

      saveQuizResult: (score, total, dialektId) => {
        const history = [...get().quizHistory, { score, total, dialektId, date: Date.now() }];
        if (history.length > 50) history.shift();
        set({
          quizHistory: history,
          lernStats: {
            total: get().lernStats.total + total,
            korrekt: get().lernStats.korrekt + score
          }
        });
      }
    }),
    { name: 'dialekto-state-v3' }
  )
);

export function useLernStats() {
  return useStore(
    useShallow((s) => {
      const entries = Object.values(s.gelernt);
      const gelernt = entries.filter((e) => e.stand >= 3).length;
      const inArbeit = entries.filter((e) => e.stand > 0 && e.stand < 3).length;
      return { gelernt, inArbeit, gesamt: entries.length };
    })
  );
}

export function useQuizGenauigkeit() {
  return useStore((s) =>
    s.lernStats.total === 0 ? 0 : Math.round((s.lernStats.korrekt / s.lernStats.total) * 100)
  );
}
