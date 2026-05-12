import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Check, Flame, Target, BookOpen, Sparkles, Trophy } from 'lucide-react';
import { useStore, useLernStats, useQuizGenauigkeit } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';
import { getDialekt } from '../data/dialekte';
import { ExpressionCard } from '../components/ExpressionCard';
import { AchievementsGrid } from '../components/Achievements';
import { StreakHeatmap } from '../components/StreakHeatmap';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function Favorites() {
  const favoriten = useStore(useShallow((s) => s.favoriten));
  const streak = useStore((s) => s.streak.count);
  const history = useStore(useShallow((s) => s.quizHistory.slice(-7).reverse()));
  const quizCount = useStore((s) => s.quizHistory.length);
  const stats = useLernStats();
  const accuracy = useQuizGenauigkeit();
  const distinctDialekte = useStore(useShallow((s) => new Set(Object.keys(s.gelernt).map(k => k.split('.')[0])).size));

  const achInput = {
    gelernt: stats.gelernt,
    favoriten: favoriten.length,
    streak,
    quizAccuracy: accuracy,
    quizCount,
    distinctDialekte
  };

  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-[.1em] mb-4">
          <Trophy size={12} /> Dein Fortschritt
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
          Dein Profil
        </h1>
        <p className="text-soft max-w-2xl">Lernfortschritt, Streak-Kalender, Quiz-Verlauf, Achievements und gespeicherte Ausdrücke — alles auf einen Blick.</p>
      </motion.div>

      {/* Stat Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        <StatCard icon={<Check size={18} />}    value={stats.gelernt}     label="Gelernt"      color="#10b981" />
        <StatCard icon={<BookOpen size={18} />} value={stats.inArbeit}    label="In Arbeit"    color="#f59e0b" />
        <StatCard icon={<Target size={18} />}   value={accuracy}          suffix="%" label="Genauigkeit"  color="#a78bfa" />
        <StatCard icon={<Flame size={18} />}    value={streak}            label="Tage Streak"  color="#fb5607" />
        <StatCard icon={<Heart size={18} />}    value={favoriten.length}  label="Favoriten"    color="#ec4899" />
      </motion.div>

      {/* Streak heatmap + Quiz history (split) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <StreakHeatmap />
        </div>
        <div className="rounded-2xl border border-app bg-elev p-5">
          <h3 className="font-serif text-lg font-semibold text-app mb-1">Letzte Quizze</h3>
          <p className="text-xs text-muted mb-4">Deine letzten 7 Versuche</p>
          {history.length === 0 ? (
            <div className="text-center py-8 text-muted text-sm">
              <Target size={24} className="mx-auto mb-2 opacity-50" />
              Noch kein Quiz absolviert.
            </div>
          ) : (
            <div className="space-y-2">
              {history.map((h, i) => {
                const pct = Math.round((h.score / h.total) * 100);
                const color = pct >= 70 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-soft"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 grid place-items-center rounded-lg font-mono text-xs font-bold text-white" style={{ background: color }}>
                        {pct}%
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-app">{h.score} / {h.total}</div>
                        <div className="text-[10px] text-muted">{new Date(h.date).toLocaleDateString('de-DE')}</div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      <section>
        <div className="flex items-end justify-between mb-5 flex-wrap gap-2">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-app">Achievements</h2>
            <p className="text-sm text-muted mt-1">
              Schalte Erfolge frei beim Lernen, Quiz spielen und Streak halten.
            </p>
          </div>
        </div>
        <AchievementsGrid input={achInput} />
      </section>

      {/* Favoriten */}
      <section>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-app mb-5">Favoriten</h2>
        {favoriten.length === 0 ? (
          <SpotlightCard className="rounded-3xl border-2 border-dashed border-app p-12 text-center">
            <Sparkles size={32} className="mx-auto mb-4 text-muted" />
            <p className="font-medium text-app mb-1">Noch keine Favoriten markiert</p>
            <p className="text-sm text-muted mb-5">Klicke auf das ♡ Symbol bei einem Ausdruck, um ihn hier zu speichern.</p>
            <Link to="/entdecken" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/40 transition-shadow">
              Dialekte erkunden
            </Link>
          </SpotlightCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {favoriten.map((key, i) => {
              const [dialektId, ausdruckId] = key.split('.');
              const d = getDialekt(dialektId);
              if (!d) return null;
              const a = d.ausdruecke.find((x) => x.id === ausdruckId);
              if (!a) return null;
              return <ExpressionCard key={key} ausdruck={a} dialekt={d} index={i} />;
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ icon, value, suffix, label, color }: { icon: React.ReactNode; value: number; suffix?: string; label: string; color: string }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
      whileHover={{ y: -3 }}
    >
      <SpotlightCard color={color} className="rounded-2xl bg-elev border border-app p-5 h-full">
        <div className="w-10 h-10 rounded-xl grid place-items-center text-white mb-3 shadow-md" style={{ background: color }}>
          {icon}
        </div>
        <div className="font-serif text-3xl font-semibold text-app leading-none">
          <AnimatedCounter value={value} duration={1.2} />{suffix}
        </div>
        <div className="text-[11px] text-muted mt-2 font-medium">{label}</div>
      </SpotlightCard>
    </motion.div>
  );
}
