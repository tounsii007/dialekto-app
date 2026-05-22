import { motion } from 'framer-motion';
import { Flame, Heart, Trophy, Target, Brain } from 'lucide-react';
import { ALLE_AUSDRUECKE } from '../../data/dialekte';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { BentoCard } from './BentoCard';
import { DailyExpressionCard } from './DailyExpressionCard';
import type { AusdruckMitDialekt } from '../../data/types';

interface Props {
  daily: AusdruckMitDialekt | null;
  streak: number;
  unlockedCount: number;
  totalAchievements: number;
  quizAccuracy: number;
  quizCount: number;
  gelernt: number;
  favoritenCount: number;
}

export function BentoSection({
  daily, streak, unlockedCount, totalAchievements,
  quizAccuracy, quizCount, gelernt, favoritenCount
}: Props) {
  const totalExpressions = ALLE_AUSDRUECKE.length;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {daily && <DailyExpressionCard daily={daily} />}

      <BentoCard to="/favoriten" delay={0.15} color="#fb5607" icon={<Flame size={20} />}>
        <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Streak</div>
        <div className="font-serif text-5xl font-semibold text-app leading-none">
          <AnimatedCounter value={streak} duration={1.2} />
          <span className="text-2xl ml-1">🔥</span>
        </div>
        <div className="text-xs text-muted mt-2">
          {streak === 0 ? 'Starte heute deinen Streak' : `${streak} ${streak === 1 ? 'Tag' : 'Tage'} in Folge`}
        </div>
      </BentoCard>

      <BentoCard to="/favoriten" delay={0.2} color="#a78bfa" icon={<Trophy size={20} />}>
        <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Achievements</div>
        <div className="font-serif text-5xl font-semibold leading-none text-gradient">
          <AnimatedCounter value={unlockedCount} />
          <span className="text-2xl text-muted ml-1">/ {totalAchievements}</span>
        </div>
        <div className="text-xs text-muted mt-2">Freigeschaltete Erfolge</div>
      </BentoCard>

      <BentoCard to="/quiz" delay={0.25} color="#06d6a0" icon={<Target size={20} />}>
        <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Quiz-Genauigkeit</div>
        <div className="font-serif text-5xl font-semibold text-app leading-none">
          <AnimatedCounter value={quizAccuracy} suffix="%" />
        </div>
        <div className="text-xs text-muted mt-2">
          {quizCount === 0 ? 'Noch kein Quiz' : `${quizCount} Quiz${quizCount === 1 ? '' : 'ze'} absolviert`}
        </div>
      </BentoCard>

      <BentoCard to="/lernen" delay={0.3} color="#ec4899" icon={<Brain size={20} />}>
        <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Gelernt</div>
        <div className="font-serif text-5xl font-semibold text-app leading-none">
          <AnimatedCounter value={gelernt} />
        </div>
        <div className="text-xs text-muted mt-2">von {totalExpressions} Ausdrücken</div>
        <div className="mt-3 h-1.5 rounded-full bg-soft overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((gelernt / totalExpressions) * 100, 100)}%` }}
            transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500"
          />
        </div>
      </BentoCard>

      <BentoCard to="/favoriten" delay={0.35} color="#f43f5e" icon={<Heart size={20} />}>
        <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Favoriten</div>
        <div className="font-serif text-5xl font-semibold text-app leading-none">
          <AnimatedCounter value={favoritenCount} />
        </div>
        <div className="text-xs text-muted mt-2">
          {favoritenCount === 0 ? 'Markiere ♡-Ausdrücke' : 'gespeicherte Ausdrücke'}
        </div>
      </BentoCard>
    </section>
  );
}
