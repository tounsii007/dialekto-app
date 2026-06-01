import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useTheme } from '../useTheme';
import { useStore } from '../../store/useStore';

describe('useTheme', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark');
    useStore.setState({ theme: 'auto' });
  });

  it('setzt die dark-Klasse bei theme=dark', () => {
    useStore.setState({ theme: 'dark' });
    renderHook(() => useTheme());
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('entfernt die dark-Klasse bei theme=light', () => {
    document.documentElement.classList.add('dark');
    useStore.setState({ theme: 'light' });
    renderHook(() => useTheme());
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('folgt bei theme=auto dem System (Mock: hell → keine dark-Klasse)', () => {
    useStore.setState({ theme: 'auto' });
    renderHook(() => useTheme());
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('gibt das aktuelle Theme zurück', () => {
    useStore.setState({ theme: 'light' });
    const { result } = renderHook(() => useTheme());
    expect(result.current).toBe('light');
  });
});
