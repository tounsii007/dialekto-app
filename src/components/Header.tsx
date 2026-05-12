import { motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Moon, Sun, SunMoon, Sparkles, Command } from 'lucide-react';
import { useStore } from '../store/useStore';
import { toast } from './ui/Toaster';
import { cn } from '../lib/utils';

const navItems = [
  { to: '/', label: 'Start', end: true },
  { to: '/entdecken', label: 'Entdecken' },
  { to: '/lernen', label: 'Lernen' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/favoriten', label: 'Favoriten' }
];

interface Props { onOpenSearch: () => void }

export function Header({ onOpenSearch }: Props) {
  const theme = useStore((s) => s.theme);
  const cycle = useStore((s) => s.cycleTheme);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 glass border-b border-app">
      <div className="max-w-7xl mx-auto flex items-center gap-3 sm:gap-6 px-4 sm:px-5 py-3">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <motion.div
            whileHover={{ rotate: -10, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 grid place-items-center text-white shadow-lg shadow-violet-500/40"
          >
            <Sparkles size={18} strokeWidth={2.5} />
          </motion.div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-bold tracking-tight text-app text-base">Dialekto</span>
            <span className="text-[10px] font-mono uppercase tracking-[.18em] text-muted mt-0.5">Deutsche Mundarten</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-soft border border-app">
          {navItems.map((item) => {
            const active = item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={cn(
                  'relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                  active ? 'text-white' : 'text-soft hover:text-app'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-md shadow-violet-500/40"
                    transition={{ type: 'spring', bounce: 0.2, duration: .55 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Command Palette button — desktop shows hint */}
          <button
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl bg-soft border border-app hover:border-strong text-soft hover:text-app transition-all group"
            aria-label="Command Palette öffnen"
          >
            <Sparkles size={14} className="text-violet-500 group-hover:rotate-12 transition-transform" />
            <span className="text-xs">Suche…</span>
            <span className="flex items-center gap-0.5 ml-2">
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-elev border border-app">⌘</kbd>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-elev border border-app">K</kbd>
            </span>
          </button>
          <button
            onClick={onOpenSearch}
            className="sm:hidden w-10 h-10 grid place-items-center rounded-xl bg-soft border border-app text-app"
            aria-label="Suche"
          >
            <Command size={18} />
          </button>

          <button
            onClick={() => {
              const next = cycle();
              const label = next === 'light' ? 'Hell' : next === 'dark' ? 'Dunkel' : 'Automatisch';
              toast(`Theme: ${label}`, 'info');
            }}
            className="w-10 h-10 grid place-items-center rounded-xl bg-soft border border-app hover:border-strong transition-all hover:-translate-y-0.5 text-app"
            aria-label="Theme wechseln"
            title="Theme wechseln (T)"
          >
            {theme === 'light' ? <Sun size={18} /> : theme === 'dark' ? <Moon size={18} /> : <SunMoon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
