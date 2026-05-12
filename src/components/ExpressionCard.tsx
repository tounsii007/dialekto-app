import { motion } from 'framer-motion';
import { Heart, Volume2, Check } from 'lucide-react';
import type { Dialekt, Ausdruck } from '../data/types';
import { KATEGORIEN } from '../data/kategorien';
import { useStore } from '../store/useStore';
import { speak } from '../lib/utils';
import { toast } from './ui/Toaster';
import { Badge } from './ui/Badge';
import { SpotlightCard } from './ui/SpotlightCard';
import { cn } from '../lib/utils';

interface Props { ausdruck: Ausdruck; dialekt: Dialekt; index?: number }

export function ExpressionCard({ ausdruck: a, dialekt: d, index = 0 }: Props) {
  const isFavorit = useStore((s) => s.isFavorit(d.id, a.id));
  const toggleFavorit = useStore((s) => s.toggleFavorit);
  const setLernstand = useStore((s) => s.setLernstand);
  const lernstand = useStore((s) => s.getLernstand(d.id, a.id));

  const cat = KATEGORIEN[a.kategorie];
  const isLearned = lernstand >= 3;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        color={d.farbe}
        intensity={0.16}
        size={320}
        className="rounded-3xl border border-app bg-elev p-6 transition-all hover:border-strong hover:-translate-y-0.5 hover:shadow-xl flex flex-col h-full"
      >
        {/* Accent stripe */}
        <div
          className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full opacity-50 group-hover:opacity-100 transition-opacity"
          style={{ background: `linear-gradient(180deg, ${d.gradient[0]}, ${d.gradient[1]})` }}
        />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge color={d.farbe} size="sm">
                <span>{cat?.icon}</span> {cat?.label}
              </Badge>
              {a.schwierigkeit && (
                <span className="text-[10px] font-mono text-muted">
                  {'●'.repeat(a.schwierigkeit)}
                  <span className="opacity-30">{'●'.repeat(3 - a.schwierigkeit)}</span>
                </span>
              )}
            </div>
            <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-app break-words">
              {a.ausdruck}
            </h3>
          </div>
        </div>

        <p className="text-base font-medium text-app mb-2">
          <span className="text-muted">↦ </span>{a.hochdeutsch}
        </p>
        <p className="text-sm text-soft leading-relaxed mb-4 flex-1">{a.bedeutung}</p>

        {a.beispiel && (
          <div
            className="rounded-2xl p-4 mb-4 text-sm border-l-2"
            style={{ background: `${d.farbe}0c`, borderColor: d.farbe }}
          >
            <div className="font-medium italic text-app mb-1">„{a.beispiel}"</div>
            {a.beispiel_hd && <div className="text-xs text-muted italic">{a.beispiel_hd}</div>}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-app mt-auto">
          <span className="text-xs text-muted font-medium flex items-center gap-1.5">
            <span className="text-base">{d.flag}</span> {d.name}
          </span>
          <div className="flex gap-1">
            <ActionButton
              label="Anhören"
              onClick={() => speak(a.ausdruck)}
              icon={<Volume2 size={16} />}
            />
            <ActionButton
              label={isFavorit ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}
              onClick={() => {
                const added = toggleFavorit(d.id, a.id);
                toast(added ? 'Zu Favoriten hinzugefügt ♥' : 'Aus Favoriten entfernt', 'success');
              }}
              icon={<Heart size={16} className={isFavorit ? 'fill-rose-500 stroke-rose-500' : ''} />}
              active={isFavorit}
            />
            <ActionButton
              label={isLearned ? 'Als nicht gelernt markieren' : 'Als gelernt markieren'}
              onClick={() => {
                setLernstand(d.id, a.id, isLearned ? 0 : 3);
                toast(isLearned ? 'Lernstand zurückgesetzt' : 'Als gelernt markiert ✓', 'success');
              }}
              icon={<Check size={16} className={isLearned ? 'stroke-emerald-500' : ''} />}
              active={isLearned}
            />
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

function ActionButton({ label, onClick, icon, active }: { label: string; onClick: () => void; icon: React.ReactNode; active?: boolean }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      title={label}
      aria-label={label}
      className={cn(
        'w-9 h-9 grid place-items-center rounded-xl transition-colors',
        active ? 'bg-soft' : 'hover:bg-soft text-muted hover:text-app'
      )}
    >
      {icon}
    </motion.button>
  );
}
