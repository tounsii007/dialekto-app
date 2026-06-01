import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

import { QuizResultScreen } from '../QuizResultScreen';
import { QuizQuestionScreen } from '../QuizQuestionScreen';
import { getPoolForSource } from '../buildQuestion';
import type { QuizState, Question } from '../types';

const item = getPoolForSource('all')[0];
const dummyQ: Question = {
  prompt: 'P',
  sub: 'S',
  correct: 'Richtig',
  options: ['Richtig', 'Falsch', 'Drei', 'Vier'],
  item,
};

function quizState(score: number, total: number, over: Partial<QuizState> = {}): QuizState {
  return {
    source: 'all',
    direction: 'dial->hd',
    questions: Array.from({ length: total }, () => dummyQ),
    idx: 0,
    score,
    history: Array.from({ length: total }, (_, i) => ({ correct: i < score })),
    selected: null,
    ...over,
  };
}

describe('QuizResultScreen — Score-Stufen', () => {
  afterEach(() => vi.useRealTimers());

  it('90 %+ → Trophäe, „Hervorragend!" (mit Seitenkanonen)', () => {
    vi.useFakeTimers();
    render(<QuizResultScreen quiz={quizState(10, 10)} onRestart={vi.fn()} onBack={vi.fn()} />);
    expect(screen.getByText('Hervorragend!')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(500)); // löst sideCannons aus
  });

  it('70 % → „Sehr gut!"', () => {
    render(<QuizResultScreen quiz={quizState(7, 10)} onRestart={vi.fn()} onBack={vi.fn()} />);
    expect(screen.getByText('Sehr gut!')).toBeInTheDocument();
  });

  it('50 % → „Solide Leistung"', () => {
    render(<QuizResultScreen quiz={quizState(5, 10)} onRestart={vi.fn()} onBack={vi.fn()} />);
    expect(screen.getByText('Solide Leistung')).toBeInTheDocument();
  });

  it('< 50 % → „Übung macht den Meister" + Buttons', () => {
    const onRestart = vi.fn();
    const onBack = vi.fn();
    render(<QuizResultScreen quiz={quizState(2, 10)} onRestart={onRestart} onBack={onBack} />);
    expect(screen.getByText('Übung macht den Meister')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Nochmal'));
    fireEvent.click(screen.getByText('Anderes Quiz'));
    expect(onRestart).toHaveBeenCalled();
    expect(onBack).toHaveBeenCalled();
  });
});

describe('QuizQuestionScreen', () => {
  it('zeigt Frage + Optionen, liest vor und beantwortet', () => {
    const onAnswer = vi.fn();
    const onBack = vi.fn();
    render(<QuizQuestionScreen quiz={quizState(0, 5)} onAnswer={onAnswer} onBack={onBack} />);
    expect(screen.getByText('P')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Anhören'));
    fireEvent.click(screen.getByText('Falsch'));
    expect(onAnswer).toHaveBeenCalledWith('Falsch');
    fireEvent.click(screen.getByText('Abbrechen'));
    expect(onBack).toHaveBeenCalled();
  });

  it('zeigt richtig/falsch-Markierung, wenn bereits gewählt', () => {
    render(
      <QuizQuestionScreen
        quiz={quizState(0, 5, { selected: 'Falsch' })}
        onAnswer={vi.fn()}
        onBack={vi.fn()}
      />,
    );
    // Optionen weiterhin sichtbar (Status correct/wrong/other gerendert)
    expect(screen.getByText('Richtig')).toBeInTheDocument();
    expect(screen.getByText('Drei')).toBeInTheDocument();
  });
});
