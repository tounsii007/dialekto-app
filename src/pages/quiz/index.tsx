import { useCallback, useEffect, useState } from 'react';
import { shuffle } from '../../lib/utils';
import { useStore, useQuizGenauigkeit } from '../../store/useStore';
import { QuizSetupScreen } from './QuizSetupScreen';
import { QuizQuestionScreen } from './QuizQuestionScreen';
import { QuizResultScreen } from './QuizResultScreen';
import { buildQuestion, getPoolForSource } from './buildQuestion';
import { QUIZ_LENGTH, type Direction, type QuizState } from './types';

const MIN_POOL_SIZE = 4;
const ANSWER_REVEAL_MS = 1000;

let lastSavedQuizId: number | null = null;
function saveResultOnce(
  quiz: QuizState,
  save: (score: number, total: number, dialektId: string) => void
) {
  const id = quiz.questions.length * 1000 + quiz.score;
  if (lastSavedQuizId === id) return;
  lastSavedQuizId = id;
  save(quiz.score, quiz.questions.length, quiz.source);
}

export function Quiz() {
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const saveQuizResult = useStore((s) => s.saveQuizResult);
  const accuracy = useQuizGenauigkeit();

  const startQuiz = useCallback((source: string, direction: Direction) => {
    const pool = getPoolForSource(source);
    if (pool.length < MIN_POOL_SIZE) return;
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
      setQuiz((q) => (q ? { ...q, idx: q.idx + 1, selected: null } : q));
    }, ANSWER_REVEAL_MS);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!quiz || quiz.idx >= quiz.questions.length || quiz.selected) return;
      if (e.key >= '1' && e.key <= '4') {
        const cur = quiz.questions[quiz.idx];
        answer(cur.options[parseInt(e.key, 10) - 1]);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quiz, answer]);

  if (!quiz) {
    return <QuizSetupScreen onStart={startQuiz} accuracy={accuracy} />;
  }
  if (quiz.idx >= quiz.questions.length) {
    saveResultOnce(quiz, saveQuizResult);
    return (
      <QuizResultScreen
        quiz={quiz}
        onRestart={() => startQuiz(quiz.source, quiz.direction)}
        onBack={() => setQuiz(null)}
      />
    );
  }
  return (
    <QuizQuestionScreen quiz={quiz} onAnswer={answer} onBack={() => setQuiz(null)} />
  );
}
