import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, Sparkles } from 'lucide-react';
import { ALLE_AUSDRUECKE, DIALEKTE, getDialekt } from '../data/dialekte';
import type { AusdruckMitDialekt } from '../data/types';
import { shuffle, speak } from '../lib/utils';
import { useStore, useQuizGenauigkeit } from '../store/useStore';
import { cn } from '../lib/utils';
import { celebrate, sideCannons } from '../lib/confetti';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SpotlightCard } from '../components/ui/SpotlightCard';

type Direction = 'dial->hd' | 'hd->dial' | 'guess-region';
const QUIZ_LENGTH = 10;

interface Question {
  prompt: string;
  sub: string;
  correct: string;
  options: string[];
  item: AusdruckMitDialekt;
}

interface QuizState {
  source: string;
  direction: Direction;
  questions: Question[];
  idx: number;
  score: number;
  history: { correct: boolean }[];
  selected: string | null;
}

export function Quiz() {
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const saveQuizResult = useStore((s) => s.saveQuizResult);
  const accuracy = useQuizGenauigkeit();

  const startQuiz = useCallback((source: string, direction: Direction) => {
    const pool = source === 'all'
      ? ALLE_AUSDRUECKE
      : (() => {
          const d = getDialekt(source);
          if (!d) return [];
          return d.ausdruecke.map((a) => ({
            ...a,
            dialektId: d.id, dialektName: d.name, dialektFlag: d.flag,
            dialektFarbe: d.farbe, dialektGradient: d.gradient
          }));
        })();
    if (pool.length < 4) return;
    const selected = shuffle(pool).slice(0, Math.min(QUIZ_LENGTH, pool.length));
    const questions = selected.map((item) => buildQuestion(item, pool, direction));
    setQuiz({ source, direction, questions, idx: 0, score: 0, history: [], selected: null });
  }, []);

  const answer = useCallback((chosen: string) => {
    setQuiz((q) => {
      if (!q) return q;
      const cur = q.questions[q.idx];
      const correct = chosen === cur.correct;
      return {
        ...q,
        selected: chosen,
        score: correct ? q.score + 1 : q.score,
        history: [...q.history, { correct }]
      };
    });
    setTimeout(() => {
      setQuiz((q) => q ? { ...q, idx: q.idx + 1, selected: null } : q);
    }, 1000);
  }, []);

  // Keyboard
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!quiz || quiz.idx >= quiz.questions.length || quiz.selected) return;
      if (e.key >= '1' && e.key <= '4') {
        const cur = quiz.questions[quiz.idx];
        answer(cur.options[parseInt(e.key) - 1]);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quiz, answer]);

  if (!quiz) return <QuizSetupScreen onStart={startQuiz} accuracy={accuracy} />;
  if (quiz.idx >= quiz.questions.length) {
    saveResultOnce(quiz, saveQuizResult);
    return <QuizResultScreen quiz={quiz} onRestart={() => startQuiz(quiz.source, quiz.direction)} onBack={() => setQuiz(null)} />;
  }
  return <QuizQuestionScreen quiz={quiz} onAnswer={answer} onBack={() => setQuiz(null)} />;
}

let lastSavedQuizId: number | null = null;
function saveResultOnce(quiz: QuizState, save: (score: number, total: number, dialektId: string) => void) {
  const id = quiz.questions.length * 1000 + quiz.score;
  if (lastSavedQuizId === id) return;
  lastSavedQuizId = id;
  save(quiz.score, quiz.questions.length, quiz.source);
}

function buildQuestion(item: AusdruckMitDialekt, pool: AusdruckMitDialekt[], direction: Direction): Question {
  const wrong = shuffle(pool.filter((p) => p.id !== item.id)).slice(0, 3);
  if (direction === 'dial->hd') {
    return {
      prompt: item.ausdruck,
      sub: `${item.dialektFlag} ${item.dialektName}`,
      correct: item.hochdeutsch,
      options: shuffle([item.hochdeutsch, ...wrong.map((w) => w.hochdeutsch)]),
      item
    };
  }
  if (direction === 'hd->dial') {
    return {
      prompt: item.hochdeutsch,
      sub: 'Hochdeutsch',
      correct: item.ausdruck,
      options: shuffle([item.ausdruck, ...wrong.map((w) => w.ausdruck)]),
      item
    };
  }
  const otherNames = shuffle(DIALEKTE.filter((d) => d.id !== item.dialektId)).slice(0, 3).map((d) => d.name);
  return {
    prompt: item.ausdruck,
    sub: '↦ ' + item.hochdeutsch,
    correct: item.dialektName,
    options: shuffle([item.dialektName, ...otherNames]),
    item
  };
}

function QuizSetupScreen({ onStart, accuracy }: { onStart: (source: string, direction: Direction) => void; accuracy: number }) {
  const modes = [
    { title: 'Dialekt → Hochdeutsch', desc: 'Was bedeutet der Dialekt-Ausdruck?', flag: '🌍', gradient: ['#8b5cf6', '#ec4899'] as [string, string], direction: 'dial->hd' as Direction },
    { title: 'Hochdeutsch → Dialekt', desc: 'Welcher Dialekt-Ausdruck passt zur Bedeutung?', flag: '🔄', gradient: ['#06d6a0', '#1b9aaa'] as [string, string], direction: 'hd->dial' as Direction },
    { title: 'Region erraten', desc: 'Aus welcher Region stammt dieser Ausdruck?', flag: '🗺️', gradient: ['#fb5607', '#ffbe0b'] as [string, string], direction: 'guess-region' as Direction }
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">🎯 Quiz</h1>
        <p className="text-muted">{QUIZ_LENGTH} Fragen pro Quiz · Genauigkeit gesamt: <span className="font-semibold text-app">{accuracy}%</span></p>
      </motion.div>

      <h2 className="font-serif text-2xl font-semibold text-app mb-4">Spielmodus wählen</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {modes.map((m, i) => (
          <motion.button
            key={m.direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * .06 }}
            whileHover={{ y: -6 }}
            onClick={() => onStart('all', m.direction)}
            className="relative text-left rounded-3xl overflow-hidden p-7 border border-app bg-elev hover:border-strong transition-colors"
          >
            <div className="absolute inset-0 opacity-[0.1] hover:opacity-[0.2] transition"
                 style={{ background: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})` }} />
            <div className="relative">
              <div className="text-4xl mb-4">{m.flag}</div>
              <h3 className="font-serif text-xl font-semibold text-app mb-1">{m.title}</h3>
              <p className="text-sm text-soft">{m.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <h2 className="font-serif text-2xl font-semibold text-app mb-4">Oder zu einem Dialekt</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {DIALEKTE.map((d, i) => (
          <motion.button
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * .03 }}
            whileHover={{ y: -4 }}
            onClick={() => onStart(d.id, 'dial->hd')}
            className="relative text-left rounded-3xl overflow-hidden p-6 border border-app bg-elev hover:border-strong transition-colors"
          >
            <div className="absolute inset-0 opacity-[0.08] hover:opacity-[0.16] transition"
                 style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }} />
            <div className="relative">
              <div className="text-3xl mb-3">{d.flag}</div>
              <h3 className="font-serif text-lg font-semibold text-app mb-1">{d.name}</h3>
              <p className="text-xs text-muted">{d.ausdruecke.length} Fragen möglich</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function QuizQuestionScreen({ quiz, onAnswer, onBack }: { quiz: QuizState; onAnswer: (chosen: string) => void; onBack: () => void }) {
  const q = quiz.questions[quiz.idx];
  const total = quiz.questions.length;
  const progress = (quiz.idx / total) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <button onClick={onBack} className="text-sm text-soft hover:text-app inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-soft">
          <ArrowLeft size={14} /> Abbrechen
        </button>
        <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden min-w-[200px]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: .35 }}
          />
        </div>
        <span className="text-sm font-mono text-muted tabular-nums">{quiz.idx + 1} / {total} · {quiz.score} Pkt</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: .3 }}
        >
          <div className="rounded-3xl bg-elev border border-app p-8 text-center shadow-lg mb-6">
            <div className="text-[10px] uppercase tracking-[.18em] text-muted font-bold mb-3">Was bedeutet</div>
            <div className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">{q.prompt}</div>
            <div className="text-sm text-muted mb-4">{q.sub}</div>
            <button
              onClick={() => speak(q.item.ausdruck)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-soft hover:text-app hover:bg-soft transition-colors"
            >
              <Volume2 size={14} /> Anhören
            </button>
          </div>

          <div className="grid gap-3">
            {q.options.map((opt, i) => {
              const isSelected = quiz.selected === opt;
              const isCorrect = quiz.selected !== null && opt === q.correct;
              const isWrong = isSelected && opt !== q.correct;
              return (
                <motion.button
                  key={opt}
                  whileTap={{ scale: .98 }}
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
                  <span className={cn(
                    'w-8 h-8 grid place-items-center rounded-lg font-mono font-bold text-sm shrink-0',
                    isCorrect ? 'bg-emerald-500 text-white' :
                    isWrong   ? 'bg-rose-500 text-white' :
                    'bg-soft'
                  )}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-app">{opt}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function QuizResultScreen({ quiz, onRestart, onBack }: { quiz: QuizState; onRestart: () => void; onBack: () => void }) {
  const total = quiz.questions.length;
  const pct = Math.round((quiz.score / total) * 100);
  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪';
  const headline = pct >= 90 ? 'Hervorragend!' : pct >= 70 ? 'Sehr gut!' : pct >= 50 ? 'Solide Leistung' : 'Übung macht den Meister';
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

  return (
    <div className="max-w-xl mx-auto text-center py-8">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
        className="text-7xl mb-6 inline-block"
      >
        {emoji}
      </motion.div>

      <ScoreRing pct={pct} />

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-3 mt-8"
      >
        {headline}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-soft mb-2"
      >
        <AnimatedCounter value={quiz.score} duration={1.2} /> von {total} Fragen richtig.
      </motion.p>

      {/* Question breakdown */}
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
        <button onClick={onRestart} className="px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/40 hover:shadow-xl hover:shadow-violet-500/60 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2">
          <Sparkles size={16} /> Nochmal
        </button>
        <button onClick={onBack} className="px-6 py-3 rounded-full bg-elev border border-app font-semibold text-app hover:bg-soft hover:border-strong transition-colors">
          Anderes Quiz
        </button>
      </motion.div>
    </div>
  );
}

function ScoreRing({ pct }: { pct: number }) {
  const r = 70;
  const C = 2 * Math.PI * r;
  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
        <circle cx="80" cy="80" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-soft opacity-30" />
        <motion.circle
          cx="80" cy="80" r={r}
          fill="none"
          stroke="url(#scoreGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: C * (1 - pct / 100) }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#06d6a0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center font-serif text-5xl font-semibold text-app">
        <AnimatedCounter value={pct} duration={1.6} suffix="%" />
      </div>
    </div>
  );
}
