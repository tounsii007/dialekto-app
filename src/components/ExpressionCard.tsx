import { motion } from 'framer-motion';
import { Heart, Volume2, Check } from 'lucide-react';
import type { Dialekt, Ausdruck } from '../data/types';
import { KATEGORIEN } from '../data/kategorien';
import { useStore } from '../store/useStore';
import { speak, cn } from '../lib/utils';
import { useTranslation } from '../i18n/useTranslation';
import { toast } from './ui/Toaster';
import { Badge } from './ui/Badge';
import { SpotlightCard } from './ui/SpotlightCard';

interface Props {
  ausdruck: Ausdruck;
  dialekt: Dialekt;
  /** Used for staggered entry animation when rendered in a grid. */
  index?: number;
}

const SPOTLIGHT_INTENSITY = 0.16;
const SPOTLIGHT_SIZE = 320;
const STAGGER_DELAY = 0.03;
const ENTRY_EASE = [0.22, 1, 0.36, 1] as const;

const MASTERED_STAND = 3;
const MAX_DIFFICULTY = 3;

export function ExpressionCard({ ausdruck, dialekt, index = 0 }: Props) {
  const isFavorit = useStore((s) => s.isFavorit(dialekt.id, ausdruck.id));
  const toggleFavorit = useStore((s) => s.toggleFavorit);
  const setLernstand = useStore((s) => s.setLernstand);
  const lernstand = useStore((s) => s.getLernstand(dialekt.id, ausdruck.id));

  const kategorie = KATEGORIEN[ausdruck.kategorie];
  const isLearned = lernstand >= MASTERED_STAND;

  const handleSpeak = () => speak(ausdruck.ausdruck);

  const handleToggleFavorit = () => {
    const added = toggleFavorit(dialekt.id, ausdruck.id);
    toast(added ? 'Zu Favoriten hinzugefügt ♥' : 'Aus Favoriten entfernt', 'success');
  };

  const handleToggleLearned = () => {
    setLernstand(dialekt.id, ausdruck.id, isLearned ? 0 : MASTERED_STAND);
    toast(isLearned ? 'Lernstand zurückgesetzt' : 'Als gelernt markiert ✓', 'success');
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * STAGGER_DELAY, ease: ENTRY_EASE }}
    >
      <SpotlightCard
        color={dialekt.farbe}
        intensity={SPOTLIGHT_INTENSITY}
        size={SPOTLIGHT_SIZE}
        className="rounded-3xl border border-app bg-elev p-6 transition-all hover:border-strong hover:-translate-y-0.5 hover:shadow-xl flex flex-col h-full"
      >
        <AccentStripe gradient={dialekt.gradient} />

        <header className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge color={dialekt.farbe} size="sm">
                <span>{kategorie?.icon}</span> {kategorie?.label}
              </Badge>
              {ausdruck.schwierigkeit && <DifficultyDots level={ausdruck.schwierigkeit} />}
            </div>
            <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-app break-words">
              {ausdruck.ausdruck}
            </h3>
          </div>
        </header>

        <p className="text-base font-medium text-app mb-2">
          <span className="text-muted">↦ </span>
          {ausdruck.hochdeutsch}
        </p>
        <p className="text-sm text-soft leading-relaxed mb-4 flex-1">{ausdruck.bedeutung}</p>

        {ausdruck.beispiel && (
          <ExampleBlock
            beispiel={ausdruck.beispiel}
            beispielHd={ausdruck.beispiel_hd}
            color={dialekt.farbe}
          />
        )}

        <footer className="flex items-center justify-between pt-4 border-t border-app mt-auto">
          <span className="text-xs text-muted font-medium flex items-center gap-1.5">
            <span className="text-base">{dialekt.flag}</span> {dialekt.name}
          </span>
          <ExpressionActions
            isFavorit={isFavorit}
            isLearned={isLearned}
            onSpeak={handleSpeak}
            onToggleFavorit={handleToggleFavorit}
            onToggleLearned={handleToggleLearned}
          />
        </footer>
      </SpotlightCard>
    </motion.article>
  );
}

function AccentStripe({ gradient }: { gradient: readonly [string, string] }) {
  return (
    <div
      className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full opacity-50 group-hover:opacity-100 transition-opacity"
      style={{ background: `linear-gradient(180deg, ${gradient[0]}, ${gradient[1]})` }}
    />
  );
}

function DifficultyDots({ level }: { level: number }) {
  const filled = Math.max(0, Math.min(MAX_DIFFICULTY, level));
  const empty = MAX_DIFFICULTY - filled;
  return (
    <span
      className="text-[10px] font-mono text-muted"
      aria-label={`Schwierigkeit ${filled} von ${MAX_DIFFICULTY}`}
    >
      {'●'.repeat(filled)}
      <span className="opacity-30">{'●'.repeat(empty)}</span>
    </span>
  );
}

function ExampleBlock({
  beispiel,
  beispielHd,
  color,
}: {
  beispiel: string;
  beispielHd?: string;
  color: string;
}) {
  return (
    <div
      className="rounded-2xl p-4 mb-4 text-sm border-l-2"
      style={{ background: `${color}0c`, borderColor: color }}
    >
      <div className="font-medium italic text-app mb-1">„{beispiel}"</div>
      {beispielHd && <div className="text-xs text-muted italic">{beispielHd}</div>}
    </div>
  );
}

interface ExpressionActionsProps {
  isFavorit: boolean;
  isLearned: boolean;
  onSpeak: () => void;
  onToggleFavorit: () => void;
  onToggleLearned: () => void;
}

function ExpressionActions({
  isFavorit,
  isLearned,
  onSpeak,
  onToggleFavorit,
  onToggleLearned,
}: ExpressionActionsProps) {
  const { t } = useTranslation();
  return (
    <div className="flex gap-1">
      <ActionButton label={t('action.listen')} onClick={onSpeak} icon={<Volume2 size={16} />} />
      <ActionButton
        label={isFavorit ? t('action.removeFavorite') : t('action.addFavorite')}
        onClick={onToggleFavorit}
        active={isFavorit}
        icon={<Heart size={16} className={isFavorit ? 'fill-rose-500 stroke-rose-500' : ''} />}
      />
      <ActionButton
        label={isLearned ? t('action.unmarkLearned') : t('action.markLearned')}
        onClick={onToggleLearned}
        active={isLearned}
        icon={<Check size={16} className={isLearned ? 'stroke-emerald-500' : ''} />}
      />
    </div>
  );
}

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  icon: React.ReactNode;
  active?: boolean;
}

function ActionButton({ label, onClick, icon, active }: ActionButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      title={label}
      aria-label={label}
      className={cn(
        'w-9 h-9 grid place-items-center rounded-xl transition-colors',
        active ? 'bg-soft' : 'hover:bg-soft text-muted hover:text-app',
      )}
    >
      {icon}
    </motion.button>
  );
}
