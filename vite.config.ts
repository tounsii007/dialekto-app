/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5181,
    host: '127.0.0.1',
  },
  build: {
    rollupOptions: {
      output: {
        // Vendor-Splitting: große, selten ändernde Libs in eigene, cachebare
        // Chunks. Zusammen mit den lazy geladenen Routen bleibt der initiale
        // Bundle klein.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // canvas-confetti wird dynamisch importiert → eigener Lazy-Chunk.
            if (id.includes('canvas-confetti')) return undefined;
            if (id.includes('framer-motion')) return 'framer-motion';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('cmdk')) return 'cmdk';
            if (id.includes('react')) return 'react-vendor';
            return 'vendor';
          }
          // Dialekt-Datensätze (kaum veränderlich) in einen cachebaren Chunk.
          if (id.includes('/src/data/')) return 'dialekt-data';
          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/main.tsx', 'src/**/*.d.ts', 'src/**/*.test.{ts,tsx}', 'src/test/**'],
    },
  },
});
