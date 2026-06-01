import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Unmount and clean up DOM after every test so tests stay independent.
afterEach(() => {
  cleanup();
});

// jsdom does not implement matchMedia — stub it so theme-detection code
// (which calls window.matchMedia('(prefers-color-scheme: dark)')) doesn't
// throw during tests.
if (typeof window !== 'undefined' && !window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// jsdom does not implement IntersectionObserver — many UI libs assume it.
if (typeof window !== 'undefined' && !('IntersectionObserver' in window)) {
  class MockIntersectionObserver {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
    takeRecords = () => [];
    root = null;
    rootMargin = '';
    thresholds: number[] = [];
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: MockIntersectionObserver,
  });
}

// jsdom implementiert ResizeObserver nicht — cmdk (Command-Palette) u. a.
// setzen ihn voraus.
if (typeof window !== 'undefined' && !('ResizeObserver' in window)) {
  class MockResizeObserver {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
  }
  Object.defineProperty(window, 'ResizeObserver', {
    writable: true,
    configurable: true,
    value: MockResizeObserver,
  });
}

// jsdom implementiert scrollIntoView nicht — cmdk ruft es auf dem aktiven Item.
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}

// jsdom (ab v26) liefert kein funktionsfähiges localStorage mehr — die
// zustand-`persist`-Middleware ruft storage.setItem() und würde sonst mit
// "storage.setItem is not a function" werfen. Ein In-Memory-Ersatz macht
// persistente Stores deterministisch testbar.
if (typeof window !== 'undefined') {
  const memory = new Map<string, string>();
  const localStorageMock = {
    getItem: (key: string) => (memory.has(key) ? memory.get(key)! : null),
    setItem: (key: string, value: string) => {
      memory.set(key, String(value));
    },
    removeItem: (key: string) => {
      memory.delete(key);
    },
    clear: () => {
      memory.clear();
    },
    key: (index: number) => Array.from(memory.keys())[index] ?? null,
    get length() {
      return memory.size;
    },
  };
  Object.defineProperty(window, 'localStorage', {
    writable: true,
    configurable: true,
    value: localStorageMock as unknown as Storage,
  });
}
