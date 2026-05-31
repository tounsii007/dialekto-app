import { useEffect } from 'react';

interface UseGlobalShortcutsOptions {
  /** Called on Cmd/Ctrl+K — typically opens a command palette. */
  onTogglePalette: () => void;
  /** Called on `/` — typically opens search (only when not typing). */
  onOpenSearch: () => void;
}

const isTypingTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
  if (target.isContentEditable) return true;
  // Fallback auf das Attribut: `isContentEditable` hängt vom Layout ab und ist
  // unter jsdom (Tests) nicht zuverlässig — das Attribut hingegen schon.
  const ce = target.getAttribute('contenteditable');
  return ce === '' || ce === 'true' || ce === 'plaintext-only';
};

/**
 * Registers app-wide keyboard shortcuts:
 *
 *   - Cmd/Ctrl + K   — toggle command palette (works while typing too)
 *   - `/`            — open search (only when not focused in an input)
 */
export function useGlobalShortcuts({
  onTogglePalette,
  onOpenSearch,
}: UseGlobalShortcutsOptions): void {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onTogglePalette();
        return;
      }

      if (isTypingTarget(e.target)) return;

      if (e.key === '/') {
        e.preventDefault();
        onOpenSearch();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onTogglePalette, onOpenSearch]);
}
