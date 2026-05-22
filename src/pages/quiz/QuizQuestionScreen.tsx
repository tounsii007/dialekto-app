import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2 } from 'lucide-react';
import { speak } from '../../lib/utils';
import { cn } from '../../lib/utils';
import type { QuizState } from './types';

interface Props {
  quiz: QuizState;
  onAnswer: (chosen: string) => void;
  onBack: () => void;
}

export function QuizQuestionScreen({ quiz, onAnswer, onBack }: Props) {
  const q = quiz.questions[quiz.idx];
  const total = quiz.questions.length;
  const progress = (quiz.idx / total) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <button
          onClick={onBack}
          className="text-sm text-soft hover:text-app inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-soft"
        >
          <ArrowLeft size={14} /> Abbrechen
        </button>
        <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden min-w-[200px]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
        <span className="text-sm font-mono text-muted tabular-nums">
          {quiz.idx + 1} / {total} · {quiz.score} Pkt
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-3xl bg-elev border border-app p-8 text-center shadow-lg mb-6">
            <div className="text-[10px] uppercase tracking-[.18em] text-muted font-bold mb-3">
              Was bedeutet
            </div>
            <div className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
              {q.prompt}
            </div>
            <div className="text-sm text-muted mb-4">{q.sub}</div>
            <button
              onClick={() => speak(q.item.ausdruck)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-soft hover:text-app hover:bg-soft transition-colors"
            >
              <Volume2 size={14} /> Anhören
            </button>
          </div>

          <div className="grid gap-3">
            {q.options.map((opt, i) => (
              <OptionButton
                key={opt}
                opt={opt}
                idx={i}
                quiz={quiz}
                correct={q.correct}
                onAnswer={onAnswer}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface OptionProps {
  opt: string;
  idx: number;
  quiz: QuizState;
  correct: string;
  onAnswer: (chosen: string) => void;
}

function OptionButton({ opt, idx, quiz, correct, onAnswer }: OptionProps) {
  const isSelected = quiz.selected === opt;
  const isCorrect = quiz.selected !== null && opt === correct;
  const isWrong = isSelected && opt !== correct;

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      disabled={quiz.selected !== null}
      onClick={() => onAnswer(opt)}
      className={cn(
        'flex items-center gap-3 px-5 py-4 rounded-2xl border-2 text-left font-medium transition-all',
        quiz.selected === null
          ? 'bg-elev border-app hover:border-violet-500 hover:-translate-y-0.5'
          : isCorrect
          ? 'border-emerald-500 bg-emerald-500/10'
          : isWrong
          ? 'border-rose-500 bg-rose-500/10'
          : 'bg-elev border-app opacity-60'
      )}
    >
      <span
        className={cn(
          'w-8 h-8 grid place-items-center rounded-lg font-mono font-bold text-sm shrink-0',
          isCorrect ? 'bg-emerald-500 text-white' :
          isWrong   ? 'bg-rose-500 text-white' :
          'bg-soft'
        )}
      >
        {String.fromCharCode(65 + idx)}
      </span>
      <span className="text-app">{opt}</span>
    </motion.button>
  );
}
