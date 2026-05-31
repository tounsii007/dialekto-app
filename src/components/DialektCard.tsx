import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Dialekt } from '../data/types';
import { SpotlightCard } from './ui/SpotlightCard';

interface Props {
  dialekt: Dialekt;
  index?: number;
}

export function DialektCard({ dialekt: d, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link to={`/dialekt/${d.id}`} className="block h-full">
        <SpotlightCard
          color={d.farbe}
          intensity={0.25}
          size={460}
          className="rounded-3xl border border-app bg-elev hover:border-strong transition-colors p-6 h-full"
        >
          {/* Soft static gradient backdrop */}
          <div
            className="absolute inset-0 opacity-[0.06] dark:opacity-[0.1]"
            style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }}
          />
          <div
            className="absolute -top-24 -right-24 w-56 h-56 rounded-full opacity-30 blur-2xl"
            style={{ background: `radial-gradient(circle, ${d.farbe}, transparent 70%)` }}
          />

          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl drop-shadow-md"
              >
                {d.flag}
              </motion.div>
              <span className="font-mono text-[10px] text-muted tracking-wider uppercase">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <h3 className="font-serif text-2xl font-semibold tracking-tight text-app mb-1">
              {d.name}
            </h3>
            <p className="text-[11px] uppercase tracking-[.14em] font-medium text-muted mb-3">
              {d.region}
            </p>
            <p className="text-sm text-soft line-clamp-2 mb-5">{d.beschreibung}</p>

            <div className="flex items-center justify-between pt-4 border-t border-app">
              <span className="font-mono text-sm font-semibold" style={{ color: d.farbe }}>
                {d.ausdruecke.length} Ausdrücke
              </span>
              <span
                className="w-9 h-9 grid place-items-center rounded-full text-white shadow-md group-hover:translate-x-1 transition-transform"
                style={{
                  background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})`,
                }}
              >
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </Link>
    </motion.div>
  );
}
