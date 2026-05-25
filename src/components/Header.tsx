import { motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Moon, Sun, SunMoon, Sparkles, Command } from 'lucide-react';
import { useStore, type Theme } from '../store/useStore';
import { toast } from './ui/Toaster';
import { cn } from '../lib/utils';

interface NavItem {
  to: string;
  label: string;
  /** If true, only exact match counts as active. */
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Start', end: true },
  { to: '/entdecken', label: 'Entdecken' },
  { to: '/lernen', label: 'Lernen' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/favoriten', label: 'Favoriten' },
];

const THEME_LABELS: Record<Theme, string> = {
  light: 'Hell',
  dark: 'Dunkel',
  auto: 'Automatisch',
};

const LOGO_HOVER = { rotate: -10, scale: 1.05 };
const LOGO_HOVER_TRANSITION = { type: 'spring' as const, stiffness: 400 };
const NAV_PILL_TRANSITION = { type: 'spring' as const, bounce: 0.2, duration: 0.55 };

interface Props {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: Props) {
  return (
    <header className="sticky top-0 z-40 glass border-b border-app">
      <div className="max-w-7xl mx-auto flex items-center gap-3 sm:gap-6 px-4 sm:px-5 py-3">
        <Logo />
        <DesktopNav />
        <div className="ml-auto flex items-center gap-2">
          <DesktopSearchButton onClick={onOpenSearch} />
          <MobileSearchButton onClick={onOpenSearch} />
          <ThemeButton />
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0 group">
      <motion.div
        whileHover={LOGO_HOVER}
        transition={LOGO_HOVER_TRANSITION}
        className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 grid place-items-center text-white shadow-lg shadow-violet-500/40"
      >
        <Sparkles size={18} strokeWidth={2.5} />
      </motion.div>
      <div className="hidden sm:flex flex-col leading-none">
        <span className="font-bold tracking-tight text-app text-base">Dialekto</span>
        <span className="text-[10px] font-mono uppercase tracking-[.18em] text-muted mt-0.5">
          Deutsche Mundarten
        </span>
      </div>
    </Link>
  );
}

function DesktopNav() {
  const location = useLocation();

  const isActive = (item: NavItem) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);

  return (
    <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-soft border border-app">
      {NAV_ITEMS.map((item) => {
        const active = isActive(item);
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={cn(
              'relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
              active ? 'text-white' : 'text-soft hover:text-app',
            )}
          >
            {active && (
              <motion.div
                layoutId="navPill"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-md shadow-violet-500/40"
                transition={NAV_PILL_TRANSITION}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

function DesktopSearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="hidden sm:flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl bg-soft border border-app hover:border-strong text-soft hover:text-app transition-all group"
      aria-label="Command Palette öffnen"
    >
      <Sparkles size={14} className="text-violet-500 group-hover:rotate-12 transition-transform" />
      <span className="text-xs">Suche…</span>
      <span className="flex items-center gap-0.5 ml-2">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}

function MobileSearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="sm:hidden w-10 h-10 grid place-items-center rounded-xl bg-soft border border-app text-app"
      aria-label="Suche"
    >
      <Command size={18} />
    </button>
  );
}

function ThemeButton() {
  const theme = useStore((s) => s.theme);
  const cycleTheme = useStore((s) => s.cycleTheme);

  const handleClick = () => {
    const next = cycleTheme();
    toast(`Theme: ${THEME_LABELS[next]}`, 'info');
  };

  return (
    <button
      onClick={handleClick}
      className="w-10 h-10 grid place-items-center rounded-xl bg-soft border border-app hover:border-strong transition-all hover:-translate-y-0.5 text-app"
      aria-label="Theme wechseln"
      title="Theme wechseln (T)"
    >
      <ThemeIcon theme={theme} />
    </button>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === 'light') return <Sun size={18} />;
  if (theme === 'dark') return <Moon size={18} />;
  return <SunMoon size={18} />;
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-elev border border-app">
      {children}
    </kbd>
  );
}
