import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Quiz } from '../index';
import { useStore } from '../../../store/useStore';

beforeEach(() => {
  useStore.setState({
    quizHistory: [],
    lernStats: { total: 0, korrekt: 0 },
  });
});

describe('Quiz-Flow', () => {
  it('zeigt den Setup-Screen mit Spielmodi', () => {
    render(
      <MemoryRouter initialEntries={['/quiz']}>
        <Quiz />
      </MemoryRouter>,
    );
    expect(screen.getByText('🎯 Quiz')).toBeInTheDocument();
    expect(screen.getByText('Spielmodus wählen')).toBeInTheDocument();
    expect(screen.getByText('Dialekt → Hochdeutsch')).toBeInTheDocument();
  });

  it('startet ein Quiz und verlässt den Setup-Screen', () => {
    render(
      <MemoryRouter initialEntries={['/quiz']}>
        <Quiz />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText('Dialekt → Hochdeutsch'));
    expect(screen.queryByText('Spielmodus wählen')).toBeNull();
  });

  it('durchläuft alle Fragen bis zum Ergebnis und speichert das Resultat', () => {
    vi.useFakeTimers();
    try {
      render(
        <MemoryRouter initialEntries={['/quiz']}>
          <Quiz />
        </MemoryRouter>,
      );
      fireEvent.click(screen.getByText('Region erraten'));
      // 10 Fragen per Tastatur (Taste „1") beantworten, jeweils Reveal-Timer ablaufen lassen.
      for (let i = 0; i < 10; i++) {
        act(() => {
          fireEvent.keyDown(window, { key: '1' });
        });
        act(() => {
          vi.advanceTimersByTime(1100);
        });
      }
      expect(useStore.getState().quizHistory.length).toBeGreaterThan(0);
      // Ergebnis-Screen: „Nochmal" startet ein neues Quiz (quiz/index onRestart)
      act(() => {
        fireEvent.click(screen.getByText('Nochmal'));
      });
      expect(screen.queryByText('Spielmodus wählen')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
