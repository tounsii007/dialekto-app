import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { Background } from './components/Background';
import { BottomNav } from './components/BottomNav';
import { CommandPalette } from './components/CommandPalette';
import { Toaster } from './components/ui/Toaster';
import { useTheme } from './hooks/useTheme';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';
import { useStore } from './store/useStore';

// Home ist die Landing-Route und LCP/CLS-kritisch → eager geladen, damit beim
// ersten Paint sofort der echte Hero steht statt eines Spinners, der dann gegen
// den vollen Inhalt getauscht wird (großer Layout-Shift / CLS).
import { Home } from './pages/home';

// Übrige Routen lazy → kleinerer initialer Bundle, schnellerer First Paint.
const Discover = lazy(() => import('./pages/Discover').then((m) => ({ default: m.Discover })));
const DialektDetail = lazy(() =>
  import('./pages/DialektDetail').then((m) => ({ default: m.DialektDetail })),
);
const Learn = lazy(() => import('./pages/learn').then((m) => ({ default: m.Learn })));
const Quiz = lazy(() => import('./pages/quiz').then((m) => ({ default: m.Quiz })));
const Favorites = lazy(() => import('./pages/Favorites').then((m) => ({ default: m.Favorites })));

const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-32" role="status" aria-label="Lädt…">
      <div className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
    </div>
  );
}

export default function App() {
  useTheme();
  const registerStreak = useStore((s) => s.registerStreak);
  const [searchOpen, setSearchOpen] = useState(false);
  // Erst nach dem Mount animieren: beim allerersten Paint soll der Inhalt sofort
  // sichtbar sein (opacity:1), nicht aus opacity:0 einfaden — das verbessert
  // FCP/LCP. Die Seiten-Transition läuft weiterhin bei echten Routenwechseln.
  const [hasMounted, setHasMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    registerStreak();
  }, [registerStreak]);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const togglePalette = useCallback(() => setSearchOpen((o) => !o), []);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useGlobalShortcuts({
    onTogglePalette: togglePalette,
    onOpenSearch: openSearch,
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Background />
      <Header onOpenSearch={openSearch} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-5 py-6 sm:py-8 pb-28 md:pb-12">
        <motion.div
          key={location.pathname}
          initial={hasMounted ? PAGE_TRANSITION.initial : false}
          animate={PAGE_TRANSITION.animate}
          transition={PAGE_TRANSITION.transition}
        >
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/entdecken" element={<Discover />} />
              <Route path="/dialekt/:id" element={<DialektDetail />} />
              <Route path="/lernen" element={<Learn />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/favoriten" element={<Favorites />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.div>
      </main>

      <footer className="hidden md:block border-t border-app text-xs text-muted py-6 px-5">
        <div className="max-w-7xl mx-auto flex justify-between flex-wrap gap-2">
          <span>
            Dialekto · Mit <span className="text-rose-500">♥</span> für die deutsche Sprachvielfalt
          </span>
          <span className="font-mono flex items-center gap-1.5">
            v2.1
            <span className="w-1 h-1 rounded-full bg-current" />
            React · TypeScript · Tailwind v4 · Framer Motion
          </span>
        </div>
      </footer>

      <BottomNav />
      <CommandPalette open={searchOpen} onClose={closeSearch} />
      <Toaster />
    </div>
  );
}
