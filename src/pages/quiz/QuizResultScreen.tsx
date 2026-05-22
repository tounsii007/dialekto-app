import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { celebrate, sideCannons } from '../../lib/confetti';
import { cn } from '../../lib/utils';
import { ScoreRing } from './ScoreRing';
import type { QuizState } from './types';

interface Props {
  quiz: QuizState;
  onRestart: () => void;
  onBack: () => void;
}

function pickEmoji(pct: number) {
  if (pct >= 90) return '🏆';
  if (pct >= 70) return '🎉';
  if (pct >= 50) return '👍';
  return '💪';
}

function pickHeadline(pct: number) {
  if (pct >= 90) return 'Hervorragend!';
  if (pct >= 70) return 'Sehr gut!';
  if (pct >= 50) return 'Solide Leistung';
  return 'Übung macht den Meister';
}

function useCelebration(pct: number) {
  const triggered = useRef(false);
  useEffect(() => {
    if (triggered.current) return;
    triggered.current = true;
    if (pct >= 90) {
      celebrate('big');
      setTimeout(() => sideCannons(), 400);
    } else if (pct >= 70) {
      celebrate('medium');
    } else if (pct >= 50) {
      celebrate('small');
    }
  }, [pct]);
}

export function QuizResultScreen({ quiz, onRestart, onBack }: Props) {
  const total = quiz.questions.length;
  const pct = Math.round((quiz.score / total) * 100);

  useCelebration(pct);

  return (
    <div className="max-w-xl mx-auto text-center py-8">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
        className="text-7xl mb-6 inline-block"
      >
        {pickEmoji(pct)}
      </motion.div>

      <ScoreRing pct={pct} />

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-3 mt-8"
      >
        {pickHeadline(pct)}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-soft mb-2"
      >
        <AnimatedCounter value={quiz.score} duration={1.2} /> von {total} Fragen richtig.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-1 mt-6 mb-8"
      >
        {quiz.history.map((h, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6 + i * 0.04, type: 'spring', stiffness: 320 }}
            className={cn(
              'w-3 h-3 rounded-full',
              h.correct ? 'bg-emerald-500' : 'bg-rose-500'
            )}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex gap-3 justify-center flex-wrap"
      >
        <button
          onClick={onRestart}
          className="px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/40 hover:shadow-xl hover:shadow-violet-500/60 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
        >
          <Sparkles size={16} /> Nochmal
        </button>
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-full bg-elev border border-app font-semibold text-app hover:bg-soft hover:border-strong transition-colors"
        >
          Anderes Quiz
        </button>
      </motion.div>
    </div>
  );
}
