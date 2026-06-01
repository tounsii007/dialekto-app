/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // SW-Registrierung als defer-Script → blockiert den ersten Paint nicht.
      injectRegister: 'script-defer',
      includeAssets: ['pwa-icon.svg'],
      manifest: {
        name: 'Dialekto · Deutsche Dialekte lernen',
        short_name: 'Dialekto',
        description:
          'Lerne deutsche Dialekte spielerisch — 12 Dialekte, Quiz, Karteikarten, Streak & Achievements.',
        lang: 'de',
        theme_color: '#0c0a1f',
        background_color: '#0c0a1f',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        categories: ['education', 'games'],
        icons: [
          {
            src: 'pwa-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff,woff2}'],
        // Google Fonts zur Laufzeit cachen → App funktioniert nach dem ersten
        // Besuch vollständig offline (inkl. Schriften).
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
      },
    }),
  ],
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
            // Diese drei hängen nur einseitig von React ab (React importiert sie
            // nie zurück) → eigener Chunk ohne Zyklusgefahr.
            if (id.includes('framer-motion')) return 'framer-motion';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('cmdk')) return 'cmdk';
            // React-Kern + react-dom, react-router, zustand und ihre internen
            // Geschwister (scheduler, use-sync-external-store) MÜSSEN zusammen
            // in EINEN Chunk. Trennt man React von z. B. scheduler oder
            // use-sync-external-store (die kein "react" im Pfad tragen und sonst
            // im vendor-Chunk landen), entsteht eine zirkuläre Chunk-
            // Abhängigkeit: react-vendor → scheduler (vendor) und vendor →
            // react. Im Prod-Build wird vendor dann vor React ausgewertet und
            // wirft top-level "Cannot read properties of undefined (reading
            // 'useLayoutEffect')" → React mountet nicht → leeres #root (NO_FCP).
            return 'react-vendor';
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
      // json-summary erzeugt coverage/coverage-summary.json (vom CI-Gate gelesen).
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      // main.tsx (Mount) + App.tsx (Router-/lazy-Zusammenbau) sind reine
      // Integrations-Einstiegspunkte — nicht sinnvoll unit-testbar.
      exclude: [
        'src/main.tsx',
        'src/App.tsx',
        'src/**/*.d.ts',
        'src/**/*.test.{ts,tsx}',
        'src/test/**',
      ],
      // Gate auf hohem Niveau. Lines/Statements/Functions nahe 100 %; die
      // Branch-Schwelle berücksichtigt unerreichbaren Defensiv-Code (z. B.
      // Fallback-Zweige, die nie ausgelöst werden).
      thresholds: {
        statements: 97,
        branches: 90,
        functions: 96,
        lines: 98,
      },
    },
  },
});
