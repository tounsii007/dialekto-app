import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../Header';
import { useStore } from '../../store/useStore';

function renderHeader(initialEntries: string[] = ['/']) {
  const onOpenSearch = vi.fn<() => void>();
  const utils = render(
    <MemoryRouter initialEntries={initialEntries}>
      <Header onOpenSearch={onOpenSearch} />
    </MemoryRouter>,
  );
  return { ...utils, onOpenSearch };
}

describe('<Header />', () => {
  beforeEach(() => {
    // Reset persisted store between tests so theme cycle is deterministic
    useStore.setState({ theme: 'auto' });
  });

  describe('navigation', () => {
    it('renders all 5 nav links', () => {
      renderHeader();
      const nav = screen.getByRole('navigation');
      const labels = ['Start', 'Entdecken', 'Lernen', 'Quiz', 'Favoriten'];
      for (const label of labels) {
        expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
      }
    });

    it('marks the matching nav link active by route', () => {
      // The active pill is a motion.div with class containing 'bg-gradient-to-br'
      // and 'from-violet-500'. It only renders on the active item.
      renderHeader(['/entdecken']);
      const nav = screen.getByRole('navigation');
      const entdecken = within(nav).getByRole('link', { name: 'Entdecken' });
      // Active items get text-white; inactive get text-soft
      expect(entdecken).toHaveClass('text-white');

      const start = within(nav).getByRole('link', { name: 'Start' });
      expect(start).not.toHaveClass('text-white');
    });
  });

  describe('search buttons', () => {
    it('calls onOpenSearch when the desktop search pill is clicked', async () => {
      const user = userEvent.setup();
      const { onOpenSearch } = renderHeader();
      // Der zugängliche Name ist der sichtbare Text „Suche…" (kein aria-label,
      // Tastenkürzel-Hint ist aria-hidden). Exakt-Match grenzt ihn vom
      // mobilen Such-Button („Suche") ab.
      const btn = screen.getByRole('button', { name: 'Suche…' });
      await user.click(btn);
      expect(onOpenSearch).toHaveBeenCalledTimes(1);
    });

    it('calls onOpenSearch when the mobile search icon is clicked', async () => {
      const user = userEvent.setup();
      const { onOpenSearch } = renderHeader();
      const btn = screen.getByRole('button', { name: 'Suche' });
      await user.click(btn);
      expect(onOpenSearch).toHaveBeenCalledTimes(1);
    });
  });

  describe('theme button', () => {
    it('cycles theme light → dark → auto on click', async () => {
      const user = userEvent.setup();
      useStore.setState({ theme: 'light' });
      renderHeader();
      const btn = screen.getByRole('button', { name: 'Theme wechseln' });

      await user.click(btn);
      expect(useStore.getState().theme).toBe('dark');

      await user.click(btn);
      expect(useStore.getState().theme).toBe('auto');

      await user.click(btn);
      expect(useStore.getState().theme).toBe('light');
    });
  });
});
