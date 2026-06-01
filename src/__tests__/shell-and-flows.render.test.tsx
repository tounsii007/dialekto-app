import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { CommandPalette } from '../components/CommandPalette';
import { Learn } from '../pages/learn';
import { useStore } from '../store/useStore';

beforeEach(() => {
  useStore.setState({
    gelernt: {},
    streak: { count: 0, lastDay: null },
    activityDays: [],
  });
});

describe('BottomNav', () => {
  it('rendert Navigations-Links', () => {
    render(
      <MemoryRouter>
        <BottomNav />
      </MemoryRouter>,
    );
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
  });
});

describe('CommandPalette', () => {
  it('rendert im geöffneten Zustand ohne Fehler', () => {
    expect(() =>
      render(
        <MemoryRouter>
          <CommandPalette open onClose={() => {}} />
        </MemoryRouter>,
      ),
    ).not.toThrow();
  });

  it('rendert im geschlossenen Zustand ohne Fehler', () => {
    expect(() =>
      render(
        <MemoryRouter>
          <CommandPalette open={false} onClose={() => {}} />
        </MemoryRouter>,
      ),
    ).not.toThrow();
  });
});

describe('Learn-Session-Flow', () => {
  it('startet über den ?dialekt-Parameter eine Lernsitzung', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/lernen?dialekt=bayerisch']}>
        <Learn />
      </MemoryRouter>,
    );
    expect(container.firstChild).toBeTruthy();
  });
});
