import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command } from 'cmdk';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  BookOpen,
  Target,
  Heart,
  Home,
  Sun,
  ArrowRight,
  Compass,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';
import { DIALEKTE, ALLE_AUSDRUECKE } from '../data/dialekte';
import { useStore } from '../store/useStore';
import { toast } from './ui/Toaster';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  path: string;
  icon: LucideIcon;
  label: string;
  hint: string;
}

const MIN_SEARCH_LEN = 2;
const MAX_AUSDRUECKE_RESULTS = 8;

const NAV_ITEMS: NavItem[] = [
  { path: '/', icon: Home, label: 'Startseite', hint: 'Übersicht & Hero' },
  { path: '/entdecken', icon: Compass, label: 'Dialekte entdecken', hint: 'Alle Regionen' },
  { path: '/lernen', icon: BookOpen, label: 'Karteikarten lernen', hint: 'Flashcards' },
  { path: '/quiz', icon: Target, label: 'Quiz starten', hint: 'Multiple Choice' },
  { path: '/favoriten', icon: Heart, label: 'Favoriten & Statistik', hint: 'Lernfortschritt' },
];

const BACKDROP_TRANSITION = { duration: 0.15 };
const PANEL_TRANSITION = { type: 'spring' as const, stiffness: 320, damping: 28 };

export function CommandPalette({ open, onClose }: Props) {
  const navigate = useNavigate();
  const cycleTheme = useStore((s) => s.cycleTheme);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (open) setSearch('');
  }, [open]);

  const go = useCallback(
    (path: string) => {
      onClose();
      navigate(path);
    },
    [navigate, onClose],
  );

  const handleCycleTheme = useCallback(() => {
    cycleTheme();
    toast('Theme gewechselt', 'info');
    onClose();
  }, [cycleTheme, onClose]);

  const ausdruckResults = useMemo(() => {
    if (search.length < MIN_SEARCH_LEN) return [];
    const needle = search.toLowerCase();
    const matches = [];
    for (const a of ALLE_AUSDRUECKE) {
      if (
        a.ausdruck.toLowerCase().includes(needle) ||
        a.hochdeutsch.toLowerCase().includes(needle)
      ) {
        matches.push(a);
        if (matches.length >= MAX_AUSDRUECKE_RESULTS) break;
      }
    }
    return matches;
  }, [search]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={BACKDROP_TRANSITION}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xl flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={PANEL_TRANSITION}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-strong border border-strong rounded-3xl shadow-2xl overflow-hidden"
          >
            <Command label="Globale Suche" loop>
              <PaletteInput value={search} onChange={setSearch} />

              <Command.List className="max-h-[60vh] overflow-y-auto p-2 scrollbar-thin">
                <Command.Empty>Keine Treffer. Versuche einen anderen Suchbegriff.</Command.Empty>

                <Command.Group heading="Springe zu">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <CommandItem
                        key={item.path}
                        onSelect={() => go(item.path)}
                        icon={<Icon size={16} />}
                        label={item.label}
                        hint={item.hint}
                      />
                    );
                  })}
                </Command.Group>

                <Command.Group heading="Aktionen">
                  <CommandItem
                    onSelect={handleCycleTheme}
                    icon={<Sun size={16} />}
                    label="Theme wechseln"
                    hint="Hell / Dunkel / Auto"
                  />
                  <CommandItem
                    onSelect={() => go('/favoriten')}
                    icon={<BarChart3 size={16} />}
                    label="Statistik anzeigen"
                    hint="Streak & Genauigkeit"
                  />
                </Command.Group>

                <Command.Group heading="Dialekte">
                  {DIALEKTE.map((d) => (
                    <CommandItem
                      key={d.id}
                      onSelect={() => go(`/dialekt/${d.id}`)}
                      icon={<span className="text-lg">{d.flag}</span>}
                      label={d.name}
                      hint={`${d.ausdruecke.length} Ausdrücke · ${d.region}`}
                      color={d.farbe}
                    />
                  ))}
                </Command.Group>

                {ausdruckResults.length > 0 && (
                  <Command.Group heading="Ausdrücke">
                    {ausdruckResults.map((a) => (
                      <CommandItem
                        key={a.dialektId + a.id}
                        onSelect={() => go(`/dialekt/${a.dialektId}`)}
                        icon={<span className="text-lg">{a.dialektFlag}</span>}
                        label={a.ausdruck}
                        hint={`↦ ${a.hochdeutsch} · ${a.dialektName}`}
                        color={a.dialektFarbe}
                      />
                    ))}
                  </Command.Group>
                )}
              </Command.List>

              <PaletteFooter />
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PaletteInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-3 px-5 py-4 border-b border-app">
      <Search size={20} className="text-muted" />
      <Command.Input
        value={value}
        onValueChange={onChange}
        placeholder="Springe zu, suche Ausdruck, wechsle Theme…"
        autoFocus
      />
      <kbd className="px-2 py-1 text-[11px] font-mono rounded-md bg-soft border border-app text-muted">
        Esc
      </kbd>
    </div>
  );
}

function PaletteFooter() {
  return (
    <div className="px-4 py-2.5 border-t border-app flex items-center justify-between text-[11px] text-muted bg-soft/50">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 rounded bg-elev border border-app font-mono">↑↓</kbd>
          navigieren
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 rounded bg-elev border border-app font-mono">↵</kbd>
          auswählen
        </span>
      </div>
      <span className="flex items-center gap-1.5">
        <Sparkles size={11} className="text-violet-500" /> Cmd+K / Strg+K
      </span>
    </div>
  );
}

interface CommandItemProps {
  icon: ReactNode;
  label: string;
  hint?: string;
  onSelect: () => void;
  color?: string;
}

function CommandItem({ icon, label, hint, onSelect, color }: CommandItemProps) {
  return (
    <Command.Item value={label + ' ' + (hint ?? '')} onSelect={onSelect}>
      <span
        className="w-8 h-8 grid place-items-center rounded-lg shrink-0"
        style={color ? { background: `${color}1c`, color } : { background: 'var(--bg-soft)' }}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-app truncate">{label}</div>
        {hint && <div className="text-xs text-muted truncate mt-0.5">{hint}</div>}
      </div>
      <ArrowRight
        size={14}
        className="text-muted opacity-0 group-data-[selected=true]:opacity-100 transition-opacity"
      />
    </Command.Item>
  );
}
