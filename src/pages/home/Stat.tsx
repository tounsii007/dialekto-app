import { motion } from 'framer-motion';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';

interface Props {
  label: string;
  value: number;
  suffix?: string;
}

export function Stat({ label, value, suffix }: Props) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
      <div className="font-serif text-3xl sm:text-4xl font-semibold text-gradient leading-none">
        <AnimatedCounter value={value} duration={1.4} />
        {suffix}
      </div>
      <div className="text-[10px] uppercase tracking-[.16em] text-muted font-medium mt-2">
        {label}
      </div>
    </motion.div>
  );
}
