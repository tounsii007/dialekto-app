import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

type Variant = 'hard' | 'med' | 'easy';

const VARIANT_CLASSES: Record<Variant, string> = {
  hard: 'hover:bg-rose-500 hover:text-white hover:border-rose-500',
  med: 'hover:bg-amber-500 hover:text-white hover:border-amber-500',
  easy: 'hover:bg-emerald-500 hover:text-white hover:border-emerald-500',
};

interface Props {
  variant: Variant;
  onClick: () => void;
  children: ReactNode;
}

export function RateButton({ variant, onClick, children }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className={cn(
        'px-5 py-2.5 rounded-full border border-app bg-elev font-semibold text-sm transition-colors',
        VARIANT_CLASSES[variant],
      )}
    >
      {children}
    </motion.button>
  );
}
