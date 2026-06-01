import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, BookOpen, Target, Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from '../i18n/useTranslation';
import type { TranslationKey } from '../i18n/translations';

const items: { to: string; labelKey: TranslationKey; Icon: typeof Home; end?: boolean }[] = [
  { to: '/', labelKey: 'nav.start', Icon: Home, end: true },
  { to: '/entdecken', labelKey: 'nav.discover', Icon: Compass },
  { to: '/lernen', labelKey: 'nav.learn', Icon: BookOpen },
  { to: '/quiz', labelKey: 'nav.quiz', Icon: Target },
  { to: '/favoriten', labelKey: 'nav.favorites', Icon: Heart },
];

export function BottomNav() {
  const location = useLocation();
  const { t } = useTranslation();
  return (
    <nav className="md:hidden fixed bottom-3 left-3 right-3 z-40 glass-strong border border-strong rounded-2xl shadow-2xl p-1.5">
      <div className="flex items-center justify-between gap-1">
        {items.map(({ to, labelKey, Icon, end }) => {
          const active = end ? location.pathname === to : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={cn(
                'relative flex flex-col items-center gap-0.5 px-2.5 py-2 flex-1 rounded-xl transition-colors',
                active ? 'text-white' : 'text-soft',
              )}
            >
              {active && (
                <motion.div
                  layoutId="bottomPill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-md shadow-violet-500/40"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <Icon size={18} className="relative z-10" strokeWidth={2.2} />
              <span className="relative z-10 text-[10px] font-semibold">{t(labelKey)}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
