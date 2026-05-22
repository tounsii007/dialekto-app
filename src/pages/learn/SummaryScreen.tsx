import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { celebrate } from '../../lib/confetti';
import { cn } from '../../lib/utils';
import type { Session } from './types';

type StatColor = 'emerald' | 'amber' | 'rose';

const COLOR_CLASS: Record<StatColor, string> = {
  emerald: 'text-emerald-500',
  amber:   'text-amber-500',
  rose:    'text-rose-500'
};

const COLOR_DELAY: Record<StatColor, number> = {
  emerald: 0.2,
  amber:   0.25,
  rose:    0.3
};

interface Props {
  session: Session;
  onRestart: () => void;
  onBack: () => void;
}

export function SummaryScreen({ session, onRestart, onBack }: Props) {
  const total = session.cards.length;
  const triggered = useRef(false);

  useEffect(() => {
    if (triggered.current) return;
    triggered.current = true;
    if (session.rated.easy > session.rated.hard) celebrate('medium');
    else celebrate('small');
  }, [session.rated]);

  return (
    <div className="max-w-xl mx-auto text-center py-12">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="text-7xl mb-6 inline-block"
      >
        🎉
      </motion.div>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-3">
        Session abgeschlossen!
      </h1>
      <p className="text-soft mb-8">
        Du hast {total} Karten zu <strong>{session.title}</strong> durchgearbeitet.
      </p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <SummaryStat label="Leicht ✓" value={session.rated.easy} color="emerald" />
        <SummaryStat label="Mittel"    value={session.rated.med}  color="amber" />
        <SummaryStat label="Schwer"    value={session.rated.hard} color="rose" />
      </div>

      <div className="flex gap-3 justify-center flex-wrap">
        <button
          onClick={onRestart}
          className="px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/40 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
        >
          <Sparkles size={16} /> Nochmal lernen
        </button>
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-full bg-elev border border-app font-semibold text-app hover:bg-soft hover:border-strong transition-colors"
        >
          Andere Quelle
        </button>
      </div>
    </div>
  );
}

interface StatProps {
  label: string;
  value: number;
  color: StatColor;
}

function SummaryStat({ label, value, color }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: COLOR_DELAY[color] }}
      className="rounded-2xl border border-app bg-elev p-5"
    >
      <div className={cn('font-serif text-3xl font-semibold', COLOR_CLASS[color])}>
        <AnimatedCounter value={value} duration={1.2} />
      </div>
      <div className="text-xs text-muted mt-1">{label}</div>
    </motion.div>
  );
}
