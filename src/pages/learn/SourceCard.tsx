import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Props {
  title: string;
  region: string;
  desc: string;
  flag: string;
  count: number;
  gradient: [string, string];
  source: string;
  onClick: () => void;
  index: number;
}

export function SourceCard({ title, region, desc, flag, count, gradient, onClick, index }: Props) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative text-left rounded-3xl overflow-hidden border border-app bg-elev hover:border-strong p-6"
    >
      <div
        className="absolute inset-0 opacity-[0.08] group-hover:opacity-[0.18] transition-opacity"
        style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      />
      <div
        className="absolute -top-24 -right-24 w-56 h-56 rounded-full opacity-25 group-hover:opacity-45 transition-opacity blur-2xl"
        style={{ background: `radial-gradient(circle, ${gradient[0]}, transparent 70%)` }}
      />
      <div className="relative">
        <div className="text-4xl mb-4 drop-shadow-md">{flag}</div>
        <h3 className="font-serif text-2xl font-semibold text-app mb-1">{title}</h3>
        <p className="text-xs uppercase tracking-[.12em] text-muted mb-3">{region}</p>
        <p className="text-sm text-soft line-clamp-2 mb-5">{desc}</p>
        <div className="flex justify-between items-center pt-4 border-t border-app">
          <span className="font-mono font-semibold text-sm" style={{ color: gradient[0] }}>
            {count} Karten
          </span>
          <span
            className="w-9 h-9 grid place-items-center rounded-full text-white shadow-md group-hover:translate-x-1 transition-transform"
            style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
          >
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
