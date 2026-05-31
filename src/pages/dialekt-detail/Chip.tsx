import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
  color?: string;
}

export function Chip({ children, active, onClick, color }: ChipProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'px-4 py-1.5 rounded-full text-sm font-medium border transition-all inline-flex items-center gap-1.5',
        active
          ? 'text-white border-transparent shadow-md'
          : 'bg-elev border-app text-soft hover:border-strong hover:text-app',
      )}
      style={active && color ? { backgroundColor: color } : undefined}
    >
      {children}
    </motion.button>
  );
}
