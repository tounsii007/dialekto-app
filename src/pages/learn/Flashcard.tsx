import { motion } from 'framer-motion';
import type { AusdruckMitDialekt } from '../../data/types';

interface Props {
  card: AusdruckMitDialekt;
  flipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ card, flipped, onFlip }: Props) {
  return (
    <div className="relative h-[420px] perspective-1000 mb-6">
      <motion.div
        className="absolute inset-0 cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 18 }}
        onClick={onFlip}
      >
        <FlashcardFront card={card} />
        <FlashcardBack card={card} />
      </motion.div>
    </div>
  );
}

function FlashcardFront({ card }: { card: AusdruckMitDialekt }) {
  return (
    <div
      className="absolute inset-0 rounded-3xl shadow-2xl bg-elev border border-app p-8 flex flex-col items-center justify-center text-center backface-hidden"
      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
    >
      <div className="text-[10px] uppercase tracking-[.18em] text-muted mb-3 font-bold">
        {card.dialektFlag} {card.dialektName}
      </div>
      <div className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-app mb-3">
        {card.ausdruck}
      </div>
      <div className="text-sm text-muted absolute bottom-6">
        Klicken oder Leertaste zum Umdrehen
      </div>
    </div>
  );
}

function FlashcardBack({ card }: { card: AusdruckMitDialekt }) {
  return (
    <div
      className="absolute inset-0 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center text-center text-white"
      style={{
        transform: 'rotateY(180deg)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        background: `linear-gradient(135deg, ${card.dialektGradient[0]}, ${card.dialektGradient[1]})`,
      }}
    >
      <div className="text-[10px] uppercase tracking-[.18em] opacity-70 mb-3 font-bold">
        Bedeutung
      </div>
      <div className="font-serif text-3xl sm:text-4xl font-medium mb-4">{card.hochdeutsch}</div>
      <div className="text-sm sm:text-base opacity-95 max-w-md leading-relaxed">
        {card.bedeutung}
      </div>
    </div>
  );
}
