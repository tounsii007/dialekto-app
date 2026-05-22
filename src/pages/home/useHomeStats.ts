import { useShallow } from 'zustand/react/shallow';
import { useStore, useLernStats } from '../../store/useStore';
import { getAchievementState } from '../../lib/achievements';

export interface HomeStats {
  gelernt: number;
  streak: number;
  favoritenCount: number;
  quizCount: number;
  quizAccuracy: number;
  unlockedAchievements: number;
  totalAchievements: number;
}

export function useHomeStats(): HomeStats {
  const stats = useLernStats();
  const streak = useStore((s) => s.streak.count);
  const favoritenCount = useStore((s) => s.favoriten.length);
  const quizCount = useStore((s) => s.quizHistory.length);
  const quizAccuracy = useStore((s) =>
    s.lernStats.total === 0
      ? 0
      : Math.round((s.lernStats.korrekt / s.lernStats.total) * 100)
  );
  const distinctDialekte = useStore(
    useShallow((s) => new Set(Object.keys(s.gelernt).map((k) => k.split('.')[0])).size)
  );

  const achievements = getAchievementState({
    gelernt: stats.gelernt,
    favoriten: favoritenCount,
    streak,
    quizAccuracy,
    quizCount,
    distinctDialekte
  });
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  return {
    gelernt: stats.gelernt,
    streak,
    favoritenCount,
    quizCount,
    quizAccuracy,
    unlockedAchievements,
    totalAchievements: achievements.length
  };
}
