import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Check, Flame, Target, BookOpen, Sparkles, Trophy } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { useStore, useLernStats, useQuizGenauigkeit } from '../store/useStore';
import { getDialekt } from '../data/dialekte';
import { useTranslation } from '../i18n/useTranslation';
import { ExpressionCard } from '../components/ExpressionCard';
import { AchievementsGrid } from '../components/Achievements';
import { StreakHeatmap } from '../components/StreakHeatmap';
import { QuizHistoryCard } from '../components/QuizHistoryCard';
import { StatCard } from '../components/StatCard';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const RECENT_QUIZ_LIMIT = 7;
const STAT_GRID_STAGGER = 0.05;

const STAT_GRID_VARIANTS = {
  hidden: {},
  show: { transition: { staggerChildren: STAT_GRID_STAGGER } },
};

/** Number of distinct dialects the user has at least one learned expression in. */
function useDistinctDialekte(): number {
  return useStore((s) => {
    const dialektIds = new Set<string>();
    for (const key of Object.keys(s.gelernt)) {
      const dialektId = key.split('.', 1)[0];
      if (dialektId) dialektIds.add(dialektId);
    }
    return dialektIds.size;
  });
}

export function Favorites() {
  const { t } = useTranslation();
  const favoriten = useStore(useShallow((s) => s.favoriten));
  const streak = useStore((s) => s.streak.count);
  const recentHistory = useStore(
    useShallow((s) => s.quizHistory.slice(-RECENT_QUIZ_LIMIT).reverse()),
  );
  const quizCount = useStore((s) => s.quizHistory.length);
  const stats = useLernStats();
  const accuracy = useQuizGenauigkeit();
  const distinctDialekte = useDistinctDialekte();

  const achievementInput = {
    gelernt: stats.gelernt,
    favoriten: favoriten.length,
    streak,
    quizAccuracy: accuracy,
    quizCount,
    distinctDialekte,
  };

  return (
    <div className="space-y-10">
      <Header />

      <motion.div
        initial="hidden"
        animate="show"
        variants={STAT_GRID_VARIANTS}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        <StatCard
          icon={<Check size={18} />}
          value={stats.gelernt}
          label={t('favorites.stat.learned')}
          color="#10b981"
        />
        <StatCard
          icon={<BookOpen size={18} />}
          value={stats.inArbeit}
          label={t('favorites.stat.inProgress')}
          color="#f59e0b"
        />
        <StatCard
          icon={<Target size={18} />}
          value={accuracy}
          suffix="%"
          label={t('favorites.stat.accuracy')}
          color="#a78bfa"
        />
        <StatCard
          icon={<Flame size={18} />}
          value={streak}
          label={t('favorites.stat.streak')}
          color="#fb5607"
        />
        <StatCard
          icon={<Heart size={18} />}
          value={favoriten.length}
          label={t('favorites.stat.favorites')}
          color="#ec4899"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <StreakHeatmap />
        </div>
        <QuizHistoryCard history={recentHistory} />
      </div>

      <section>
        <div className="flex items-end justify-between mb-5 flex-wrap gap-2">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-app">
              {t('favorites.achievements')}
            </h2>
            <p className="text-sm text-muted mt-1">{t('favorites.achievementsSubtitle')}</p>
          </div>
        </div>
        <AchievementsGrid input={achievementInput} />
      </section>

      <section>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-app mb-5">
          {t('favorites.savedTitle')}
        </h2>
        {favoriten.length === 0 ? <EmptyFavoritesCard /> : <FavoritesGrid keys={favoriten} />}
      </section>
    </div>
  );
}

function Header() {
  const { t } = useTranslation();
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-[.1em] mb-4">
        <Trophy size={12} /> {t('favorites.badge')}
      </div>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
        {t('favorites.title')}
      </h1>
      <p className="text-soft max-w-2xl">{t('favorites.subtitle')}</p>
    </motion.div>
  );
}

function EmptyFavoritesCard() {
  const { t } = useTranslation();
  return (
    <SpotlightCard className="rounded-3xl border-2 border-dashed border-app p-12 text-center">
      <Sparkles size={32} className="mx-auto mb-4 text-muted" />
      <p className="font-medium text-app mb-1">{t('favorites.emptyTitle')}</p>
      <p className="text-sm text-muted mb-5">{t('favorites.emptyDesc')}</p>
      <Link
        to="/entdecken"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/40 transition-shadow"
      >
        {t('favorites.explore')}
      </Link>
    </SpotlightCard>
  );
}

function FavoritesGrid({ keys }: { keys: string[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {keys.map((key, i) => {
        const [dialektId, ausdruckId] = key.split('.');
        const dialekt = getDialekt(dialektId);
        if (!dialekt) return null;
        const ausdruck = dialekt.ausdruecke.find((x) => x.id === ausdruckId);
        if (!ausdruck) return null;
        return <ExpressionCard key={key} ausdruck={ausdruck} dialekt={dialekt} index={i} />;
      })}
    </div>
  );
}
