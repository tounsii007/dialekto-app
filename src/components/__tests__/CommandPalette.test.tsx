import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { CommandPalette } from '../CommandPalette';
import { useStore } from '../../store/useStore';

const wrapper = ({ children }: { children: ReactNode }) => <MemoryRouter>{children}</MemoryRouter>;

beforeEach(() => {
  useStore.setState({ theme: 'auto' });
});

describe('CommandPalette', () => {
  it('rendert geschlossen nichts Sichtbares', () => {
    render(<CommandPalette open={false} onClose={() => {}} />, { wrapper });
    expect(screen.queryByText('Startseite')).toBeNull();
  });

  it('zeigt Navigationsziele, Aktionen und Dialekte', () => {
    render(<CommandPalette open onClose={() => {}} />, { wrapper });
    expect(screen.getByText('Startseite')).toBeInTheDocument();
    expect(screen.getByText('Theme wechseln')).toBeInTheDocument();
    expect(screen.getByText('Bayerisch')).toBeInTheDocument();
  });

  it('navigiert bei Auswahl und schließt', () => {
    const onClose = vi.fn();
    render(<CommandPalette open onClose={onClose} />, { wrapper });
    fireEvent.click(screen.getByText('Startseite'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('wechselt das Theme über die Aktion', () => {
    const onClose = vi.fn();
    useStore.setState({ theme: 'light' });
    render(<CommandPalette open onClose={onClose} />, { wrapper });
    fireEvent.click(screen.getByText('Theme wechseln'));
    expect(useStore.getState().theme).toBe('dark');
    expect(onClose).toHaveBeenCalled();
  });

  it('findet Ausdrücke bei Sucheingabe', () => {
    render(<CommandPalette open onClose={() => {}} />, { wrapper });
    const input = screen.getByPlaceholderText(/Springe zu/i);
    fireEvent.change(input, { target: { value: 'servus' } });
    expect(screen.getByText('Ausdrücke')).toBeInTheDocument();
  });

  it('schließt beim Klick auf den Hintergrund', () => {
    const onClose = vi.fn();
    const { container } = render(<CommandPalette open onClose={onClose} />, { wrapper });
    fireEvent.click(container.querySelector('.fixed.inset-0') as HTMLElement);
    expect(onClose).toHaveBeenCalled();
  });
});
