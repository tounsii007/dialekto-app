import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { Background } from './components/Background';
import { BottomNav } from './components/BottomNav';
import { CommandPalette } from './components/CommandPalette';
import { Toaster } from './components/ui/Toaster';
import { useTheme } from './hooks/useTheme';
import { useStore } from './store/useStore';

import { Home } from './pages/home';
import { Discover } from './pages/Discover';
import { DialektDetail } from './pages/DialektDetail';
import { Learn } from './pages/learn';
import { Quiz } from './pages/quiz';
import { Favorites } from './pages/Favorites';

export default function App() {
  useTheme();
  const registerStreak = useStore((s) => s.registerStreak);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { registerStreak(); }, [registerStreak]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable;

      // Cmd/Ctrl+K opens command palette anywhere
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
        return;
      }

      if (typing) return;
      if (e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Background />
      <Header onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-5 py-6 sm:py-8 pb-28 md:pb-12">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/entdecken" element={<Discover />} />
            <Route path="/dialekt/:id" element={<DialektDetail />} />
            <Route path="/lernen" element={<Learn />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/favoriten" element={<Favorites />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.div>
      </main>

      <footer className="hidden md:block border-t border-app text-xs text-muted py-6 px-5">
        <div className="max-w-7xl mx-auto flex justify-between flex-wrap gap-2">
          <span>Dialekto · Mit <span className="text-rose-500">♥</span> für die deutsche Sprachvielfalt</span>
          <span className="font-mono opacity-70 flex items-center gap-1.5">
            v2.1
            <span className="w-1 h-1 rounded-full bg-current" />
            React · TypeScript · Tailwind v4 · Framer Motion
          </span>
        </div>
      </footer>

      <BottomNav />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Toaster />
    </div>
  );
}
