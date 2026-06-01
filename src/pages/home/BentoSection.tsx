import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Flame, Heart, Trophy, Target, Brain } from 'lucide-react';
import { ALLE_AUSDRUECKE } from '../../data/dialekte';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { BentoCard } from './BentoCard';
import { DailyExpressionCard } from './DailyExpressionCard';
import type { AusdruckMitDialekt } from '../../data/types';

const ACCENT = {
  streak: '#fb5607',
  achievements: '#a78bfa',
  quiz: '#06d6a0',
  learning: '#ec4899',
  favoriten: '#f43f5e',
} as const;

const ENTRY_DELAYS = {
  streak: 0.15,
  achievements: 0.2,
  quiz: 0.25,
  learning: 0.3,
  favoriten: 0.35,
};

const pluralize = (n: number, one: string, many: string): string => (n === 1 ? one : many);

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
  daily,
  streak,
  unlockedCount,
  totalAchievements,
  quizAccuracy,
  quizCount,
  gelernt,
  favoritenCount,
}: Props) {
  const totalExpressions = ALLE_AUSDRUECKE.length;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {daily && <DailyExpressionCard daily={daily} />}

      <BentoCard
        to="/favoriten"
        delay={ENTRY_DELAYS.streak}
        color={ACCENT.streak}
        icon={<Flame size={20} />}
      >
        <BentoLabel>Streak</BentoLabel>
        <BentoValue>
          <AnimatedCounter value={streak} duration={1.2} />
          <span className="text-2xl ml-1">🔥</span>
        </BentoValue>
        <BentoCaption>
          {streak === 0
            ? 'Starte heute deinen Streak'
            : `${streak} ${pluralize(streak, 'Tag', 'Tage')} in Folge`}
        </BentoCaption>
      </BentoCard>

      <BentoCard
        to="/favoriten"
        delay={ENTRY_DELAYS.achievements}
        color={ACCENT.achievements}
        icon={<Trophy size={20} />}
      >
        <BentoLabel>Achievements</BentoLabel>
        <BentoValue className="text-gradient">
          <AnimatedCounter value={unlockedCount} />
          <span className="text-2xl text-muted ml-1">/ {totalAchievements}</span>
        </BentoValue>
        <BentoCaption>Freigeschaltete Erfolge</BentoCaption>
      </BentoCard>

      <BentoCard
        to="/quiz"
        delay={ENTRY_DELAYS.quiz}
        color={ACCENT.quiz}
        icon={<Target size={20} />}
      >
        <BentoLabel>Quiz-Genauigkeit</BentoLabel>
        <BentoValue>
          <AnimatedCounter value={quizAccuracy} suffix="%" />
        </BentoValue>
        <BentoCaption>
          {quizCount === 0
            ? 'Noch kein Quiz'
            : `${quizCount} ${pluralize(quizCount, 'Quiz', 'Quizze')} absolviert`}
        </BentoCaption>
      </BentoCard>

      <BentoCard
        to="/lernen"
        delay={ENTRY_DELAYS.learning}
        color={ACCENT.learning}
        icon={<Brain size={20} />}
      >
        <BentoLabel>Gelernt</BentoLabel>
        <BentoValue>
          <AnimatedCounter value={gelernt} />
        </BentoValue>
        <BentoCaption>von {totalExpressions} Ausdrücken</BentoCaption>
        <ProgressBar value={gelernt} max={totalExpressions} />
      </BentoCard>

      <BentoCard
        to="/favoriten"
        delay={ENTRY_DELAYS.favoriten}
        color={ACCENT.favoriten}
        icon={<Heart size={20} />}
      >
        <BentoLabel>Favoriten</BentoLabel>
        <BentoValue>
          <AnimatedCounter value={favoritenCount} />
        </BentoValue>
        <BentoCaption>
          {favoritenCount === 0 ? 'Markiere ♡-Ausdrücke' : 'gespeicherte Ausdrücke'}
        </BentoCaption>
      </BentoCard>
    </section>
  );
}

function BentoLabel({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">
      {children}
    </div>
  );
}

function BentoValue({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`font-serif text-5xl font-semibold text-app leading-none ${className ?? ''}`.trim()}
    >
      {children}
    </div>
  );
}

function BentoCaption({ children }: { children: ReactNode }) {
  return <div className="text-xs text-muted mt-2">{children}</div>;
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div
      className="mt-3 h-1.5 rounded-full bg-soft overflow-hidden"
      role="progressbar"
      aria-label="Fortschritt"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
        className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500"
      />
    </div>
  );
}
