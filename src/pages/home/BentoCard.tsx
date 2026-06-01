import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from '../../components/ui/SpotlightCard';

interface Props {
  to: string;
  color: string;
  icon: ReactNode;
  delay: number;
  children: ReactNode;
}

export function BentoCard({ to, color, icon, delay, children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
      whileHover={{ y: -4 }}
    >
      <Link to={to} className="block h-full">
        <SpotlightCard
          color={color}
          intensity={0.22}
          className="rounded-3xl border border-app bg-elev p-6 h-full transition-colors hover:border-strong"
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-xl grid place-items-center text-white shadow-md"
              style={{
                background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 60%, #000))`,
              }}
            >
              {icon}
            </div>
            <ArrowUpRight size={16} className="text-muted" />
          </div>
          {children}
        </SpotlightCard>
      </Link>
    </motion.div>
  );
}
