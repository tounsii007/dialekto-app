import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGlobalShortcuts } from '../useGlobalShortcuts';

function dispatchKey(target: EventTarget, init: KeyboardEventInit) {
  act(() => {
    target.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, ...init }));
  });
}

describe('useGlobalShortcuts', () => {
  let onTogglePalette: Mock<() => void>;
  let onOpenSearch: Mock<() => void>;

  beforeEach(() => {
    onTogglePalette = vi.fn<() => void>();
    onOpenSearch = vi.fn<() => void>();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('opens palette on Ctrl+K', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    dispatchKey(window, { key: 'k', ctrlKey: true });
    expect(onTogglePalette).toHaveBeenCalledTimes(1);
    expect(onOpenSearch).not.toHaveBeenCalled();
  });

  it('opens palette on Cmd+K (Mac)', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    dispatchKey(window, { key: 'k', metaKey: true });
    expect(onTogglePalette).toHaveBeenCalledTimes(1);
  });

  it('Cmd/Ctrl+K is case-insensitive (capital K)', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    dispatchKey(window, { key: 'K', ctrlKey: true });
    expect(onTogglePalette).toHaveBeenCalledTimes(1);
  });

  it('opens search on `/` when not typing', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    dispatchKey(window, { key: '/' });
    expect(onOpenSearch).toHaveBeenCalledTimes(1);
    expect(onTogglePalette).not.toHaveBeenCalled();
  });

  it('does NOT open search on `/` when focus is in an input', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.focus();
    dispatchKey(input, { key: '/' });
    expect(onOpenSearch).not.toHaveBeenCalled();
  });

  it('does NOT open search on `/` when focus is in a textarea', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    const ta = document.createElement('textarea');
    document.body.appendChild(ta);
    ta.focus();
    dispatchKey(ta, { key: '/' });
    expect(onOpenSearch).not.toHaveBeenCalled();
  });

  it('does NOT open search on `/` when focus is in a contenteditable', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    const div = document.createElement('div');
    // setAttribute statt der IDL-Property: jsdom spiegelt `contentEditable`
    // nicht zuverlässig aufs Attribut, der Hook prüft beides.
    div.setAttribute('contenteditable', 'true');
    div.tabIndex = 0;
    document.body.appendChild(div);
    div.focus();
    dispatchKey(div, { key: '/' });
    expect(onOpenSearch).not.toHaveBeenCalled();
  });

  it('DOES open palette on Cmd/Ctrl+K even when typing in an input', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.focus();
    dispatchKey(input, { key: 'k', ctrlKey: true });
    expect(onTogglePalette).toHaveBeenCalledTimes(1);
  });

  it('ignores other keys', () => {
    renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    dispatchKey(window, { key: 'a' });
    dispatchKey(window, { key: 'Escape' });
    dispatchKey(window, { key: 'Enter' });
    expect(onTogglePalette).not.toHaveBeenCalled();
    expect(onOpenSearch).not.toHaveBeenCalled();
  });

  it('cleans up listener on unmount', () => {
    const { unmount } = renderHook(() => useGlobalShortcuts({ onTogglePalette, onOpenSearch }));
    unmount();
    dispatchKey(window, { key: 'k', ctrlKey: true });
    expect(onTogglePalette).not.toHaveBeenCalled();
  });
});
