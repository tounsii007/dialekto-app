import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command } from 'cmdk';
import { useNavigate } from 'react-router-dom';
import {
  Search, Sparkles, BookOpen, Target, Heart, Home, Sun, Moon, ArrowRight,
  Compass, BarChart3
} from 'lucide-react';
import { DIALEKTE, ALLE_AUSDRUECKE } from '../data/dialekte';
import { useStore } from '../store/useStore';
import { toast } from './ui/Toaster';

interface Props { open: boolean; onClose: () => void }

export function CommandPalette({ open, onClose }: Props) {
  const navigate = useNavigate();
  const cycleTheme = useStore((s) => s.cycleTheme);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (open) setSearch('');
  }, [open]);

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xl flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: .98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-strong border border-strong rounded-3xl shadow-2xl overflow-hidden"
          >
            <Command label="Globale Suche" loop>
              <div className="flex items-center gap-3 px-5 py-4 border-b border-app">
                <Search size={20} className="text-muted" />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Springe zu, suche Ausdruck, wechsle Theme…"
                  autoFocus
                />
                <kbd className="px-2 py-1 text-[11px] font-mono rounded-md bg-soft border border-app text-muted">
                  Esc
                </kbd>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2 scrollbar-thin">
                <Command.Empty>Keine Treffer. Versuche einen anderen Suchbegriff.</Command.Empty>

                <Command.Group heading="Springe zu">
                  <CommandItem onSelect={() => go('/')}              icon={<Home size={16} />}     label="Startseite" hint="Übersicht & Hero" />
                  <CommandItem onSelect={() => go('/entdecken')}     icon={<Compass size={16} />}  label="Dialekte entdecken" hint="Alle Regionen" />
                  <CommandItem onSelect={() => go('/lernen')}        icon={<BookOpen size={16} />} label="Karteikarten lernen" hint="Flashcards" />
                  <CommandItem onSelect={() => go('/quiz')}          icon={<Target size={16} />}   label="Quiz starten" hint="Multiple Choice" />
                  <CommandItem onSelect={() => go('/favoriten')}     icon={<Heart size={16} />}    label="Favoriten & Statistik" hint="Lernfortschritt" />
                </Command.Group>

                <Command.Group heading="Aktionen">
                  <CommandItem onSelect={() => { cycleTheme(); toast('Theme gewechselt', 'info'); onClose(); }} icon={<Sun size={16} />}   label="Theme wechseln" hint="Hell / Dunkel / Auto" />
                  <CommandItem onSelect={() => go('/favoriten')} icon={<BarChart3 size={16} />} label="Statistik anzeigen" hint="Streak & Genauigkeit" />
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

                {search.length >= 2 && (
                  <Command.Group heading="Ausdrücke">
                    {ALLE_AUSDRUECKE
                      .filter((a) =>
                        a.ausdruck.toLowerCase().includes(search.toLowerCase()) ||
                        a.hochdeutsch.toLowerCase().includes(search.toLowerCase())
                      )
                      .slice(0, 8)
                      .map((a) => (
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
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CommandItem({
  icon, label, hint, onSelect, color
}: { icon: React.ReactNode; label: string; hint?: string; onSelect: () => void; color?: string }) {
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
      <ArrowRight size={14} className="text-muted opacity-0 group-data-[selected=true]:opacity-100 transition-opacity" />
    </Command.Item>
  );
}
