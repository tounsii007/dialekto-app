import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2 } from 'lucide-react';
import { speak, cn } from '../../lib/utils';
import type { QuizState } from './types';

const LETTER_A_CODE = 65;
const QUESTION_TRANSITION = { duration: 0.3 };
const PROGRESS_TRANSITION = { duration: 0.35 };

interface Props {
  quiz: QuizState;
  onAnswer: (chosen: string) => void;
  onBack: () => void;
}

export function QuizQuestionScreen({ quiz, onAnswer, onBack }: Props) {
  const question = quiz.questions[quiz.idx];
  const total = quiz.questions.length;
  const progressPct = (quiz.idx / total) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <TopBar
        onBack={onBack}
        progressPct={progressPct}
        idx={quiz.idx}
        total={total}
        score={quiz.score}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={QUESTION_TRANSITION}
        >
          <QuestionCard
            prompt={question.prompt}
            sub={question.sub}
            ausdruck={question.item.ausdruck}
          />

          <div className="grid gap-3">
            {question.options.map((opt, i) => (
              <OptionButton
                key={opt}
                opt={opt}
                index={i}
                selected={quiz.selected}
                correct={question.correct}
                onAnswer={onAnswer}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface TopBarProps {
  onBack: () => void;
  progressPct: number;
  idx: number;
  total: number;
  score: number;
}

function TopBar({ onBack, progressPct, idx, total, score }: TopBarProps) {
  return (
    <div className="flex items-center gap-4 mb-6 flex-wrap">
      <button
        onClick={onBack}
        className="text-sm text-soft hover:text-app inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-soft"
      >
        <ArrowLeft size={14} /> Abbrechen
      </button>
      <div
        className="flex-1 h-2 rounded-full bg-soft overflow-hidden min-w-[200px]"
        role="progressbar"
        aria-label="Quiz-Fortschritt"
        aria-valuenow={idx}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${progressPct}%` }}
          transition={PROGRESS_TRANSITION}
        />
      </div>
      <span className="text-sm font-mono text-muted tabular-nums">
        {idx + 1} / {total} · {score} Pkt
      </span>
    </div>
  );
}

interface QuestionCardProps {
  prompt: string;
  sub: string;
  /** Underlying dialect expression, read aloud via Web Speech API on tap. */
  ausdruck: string;
}

function QuestionCard({ prompt, sub, ausdruck }: QuestionCardProps) {
  return (
    <div className="rounded-3xl bg-elev border border-app p-8 text-center shadow-lg mb-6">
      <div className="text-[10px] uppercase tracking-[.18em] text-muted font-bold mb-3">
        Was bedeutet
      </div>
      <div className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
        {prompt}
      </div>
      <div className="text-sm text-muted mb-4">{sub}</div>
      <button
        onClick={() => speak(ausdruck)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-soft hover:text-app hover:bg-soft transition-colors"
        aria-label={`„${ausdruck}" anhören`}
      >
        <Volume2 size={14} /> Anhören
      </button>
    </div>
  );
}

interface OptionProps {
  opt: string;
  index: number;
  selected: string | null;
  correct: string;
  onAnswer: (chosen: string) => void;
}

type OptionState = 'unanswered' | 'correct' | 'wrong' | 'other';

function optionStateFor(opt: string, selected: string | null, correct: string): OptionState {
  if (selected === null) return 'unanswered';
  if (opt === correct) return 'correct';
  if (opt === selected) return 'wrong';
  return 'other';
}

const BUTTON_STATE_CLASS: Record<OptionState, string> = {
  unanswered: 'bg-elev border-app hover:border-violet-500 hover:-translate-y-0.5',
  correct: 'border-emerald-500 bg-emerald-500/10',
  wrong: 'border-rose-500 bg-rose-500/10',
  other: 'bg-elev border-app opacity-60',
};

const LETTER_BADGE_CLASS: Record<OptionState, string> = {
  unanswered: 'bg-soft',
  correct: 'bg-emerald-500 text-white',
  wrong: 'bg-rose-500 text-white',
  other: 'bg-soft',
};

function OptionButton({ opt, index, selected, correct, onAnswer }: OptionProps) {
  const state = optionStateFor(opt, selected, correct);
  const letter = String.fromCharCode(LETTER_A_CODE + index);

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      disabled={selected !== null}
      onClick={() => onAnswer(opt)}
      className={cn(
        'flex items-center gap-3 px-5 py-4 rounded-2xl border-2 text-left font-medium transition-all',
        BUTTON_STATE_CLASS[state],
      )}
    >
      <span
        className={cn(
          'w-8 h-8 grid place-items-center rounded-lg font-mono font-bold text-sm shrink-0',
          LETTER_BADGE_CLASS[state],
        )}
      >
        {letter}
      </span>
      <span className="text-app">{opt}</span>
    </motion.button>
  );
}
