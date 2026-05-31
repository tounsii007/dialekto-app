import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Volume2 } from 'lucide-react';
import { speak } from '../../lib/utils';
import { cn } from '../../lib/utils';
import { useStore } from '../../store/useStore';
import { toast } from '../../components/ui/Toaster';
import { Flashcard } from './Flashcard';
import { RateButton } from './RateButton';
import type { Rating, Session } from './types';

interface Props {
  session: Session;
  onFlip: () => void;
  onRate: (stand: Rating) => void;
  onPrev: () => void;
  onBack: () => void;
}

export function FlashcardScreen({ session, onFlip, onRate, onPrev, onBack }: Props) {
  const c = session.cards[session.idx];
  const total = session.cards.length;
  const progress = (session.idx / total) * 100;
  const isFavorit = useStore((s) => s.isFavorit(c.dialektId, c.id));
  const toggleFavorit = useStore((s) => s.toggleFavorit);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="text-sm text-soft hover:text-app inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-soft"
        >
          <ArrowLeft size={14} /> Auswahl
        </button>
        <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <span className="text-sm font-mono text-muted tabular-nums">
          {session.idx + 1} / {total}
        </span>
      </div>

      <Flashcard card={c} flipped={session.flipped} onFlip={onFlip} />

      <div className="flex items-center justify-between gap-3 mb-4">
        <button
          onClick={onPrev}
          disabled={session.idx === 0}
          className="w-12 h-12 grid place-items-center rounded-full bg-elev border border-app hover:border-strong disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex gap-2">
          <RateButton variant="hard" onClick={() => onRate(1)}>
            Schwer
          </RateButton>
          <RateButton variant="med" onClick={() => onRate(2)}>
            Mittel
          </RateButton>
          <RateButton variant="easy" onClick={() => onRate(3)}>
            Leicht
          </RateButton>
        </div>
        <button
          onClick={() => speak(c.ausdruck)}
          className="w-12 h-12 grid place-items-center rounded-full bg-elev border border-app hover:border-strong hover:-translate-y-0.5 transition-all"
        >
          <Volume2 size={18} />
        </button>
      </div>

      <div className="text-center">
        <button
          onClick={() => {
            const added = toggleFavorit(c.dialektId, c.id);
            toast(added ? 'Zu Favoriten hinzugefügt ♥' : 'Aus Favoriten entfernt', 'success');
          }}
          className={cn(
            'inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full transition-colors',
            isFavorit ? 'text-rose-500 bg-rose-500/10' : 'text-muted hover:text-app hover:bg-soft',
          )}
        >
          <Heart size={14} className={isFavorit ? 'fill-rose-500' : ''} />
          {isFavorit ? 'Favorit' : 'Zu Favoriten'}
        </button>
      </div>
    </div>
  );
}
