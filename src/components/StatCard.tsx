import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './ui/SpotlightCard';
import { AnimatedCounter } from './ui/AnimatedCounter';

interface StatCardProps {
  icon: ReactNode;
  value: number;
  /** Optional suffix appended to the value (e.g. "%"). */
  suffix?: string;
  label: string;
  color: string;
}

const REVEAL_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function StatCard({ icon, value, suffix, label, color }: StatCardProps) {
  return (
    <motion.div variants={REVEAL_VARIANTS} whileHover={{ y: -3 }}>
      <SpotlightCard color={color} className="rounded-2xl bg-elev border border-app p-5 h-full">
        <div
          className="w-10 h-10 rounded-xl grid place-items-center text-white mb-3 shadow-md"
          style={{ background: color }}
        >
          {icon}
        </div>
        <div className="font-serif text-3xl font-semibold text-app leading-none">
          <AnimatedCounter value={value} duration={1.2} />
          {suffix}
        </div>
        <div className="text-[11px] text-muted mt-2 font-medium">{label}</div>
      </SpotlightCard>
    </motion.div>
  );
}
