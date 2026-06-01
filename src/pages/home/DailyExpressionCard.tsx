import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Volume2, ArrowUpRight } from 'lucide-react';
import { speak } from '../../lib/utils';
import type { AusdruckMitDialekt } from '../../data/types';

export function DailyExpressionCard({ daily }: { daily: AusdruckMitDialekt }) {
  const navigate = useNavigate();
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/dialekt/${daily.dialektId}`)}
      className="md:col-span-2 relative text-left rounded-3xl p-8 text-white overflow-hidden min-h-[260px]"
      style={{
        background: `linear-gradient(135deg, ${daily.dialektGradient[0]}, ${daily.dialektGradient[1]})`,
      }}
    >
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/15 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none noise" />
      <div className="relative h-full flex flex-col">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-[.12em] mb-4 self-start backdrop-blur-sm">
          <Sparkles size={12} /> Ausdruck des Tages
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] mb-2">
          {daily.ausdruck}
        </h2>
        <p className="text-lg sm:text-xl opacity-95 mb-3">↦ {daily.hochdeutsch}</p>
        <p className="text-sm opacity-90 max-w-2xl leading-relaxed mb-auto line-clamp-2">
          {daily.bedeutung}
        </p>
        <div className="flex items-center justify-between mt-6 flex-wrap gap-3">
          <span className="text-sm opacity-90 flex items-center gap-2">
            <span className="text-xl">{daily.dialektFlag}</span> {daily.dialektName}
          </span>
          <div className="flex gap-2">
            <span
              role="button"
              aria-label={`„${daily.ausdruck}" anhören`}
              onClick={(e) => {
                e.stopPropagation();
                speak(daily.ausdruck);
              }}
              className="w-10 h-10 grid place-items-center rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur transition-colors cursor-pointer"
            >
              <Volume2 size={18} />
            </span>
            <span
              aria-hidden="true"
              className="w-10 h-10 grid place-items-center rounded-xl bg-white/20"
            >
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
