import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Sparkles } from 'lucide-react';
import type { Dialekt } from '../../data/types';
import { Meta } from './Meta';

export function DialektHero({ d }: { d: Dialekt }) {
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-3xl overflow-hidden p-8 sm:p-10 mb-8 text-white"
      style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }}
    >
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/15 blur-3xl pointer-events-none" />

      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-sm font-medium mb-6 backdrop-blur-sm transition-colors"
      >
        <ArrowLeft size={14} /> Zurück
      </button>

      <div className="flex items-end gap-4 mb-3 flex-wrap">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.1 }}
          className="text-5xl sm:text-6xl drop-shadow-lg"
        >
          {d.flag}
        </motion.div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-none">
          {d.name}
        </h1>
      </div>

      <p className="text-base sm:text-lg opacity-95 mb-4">{d.region}</p>
      <p className="text-sm sm:text-base opacity-95 max-w-3xl leading-relaxed mb-6">
        {d.beschreibung}
      </p>

      {d.fact && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-xs font-medium mb-6 backdrop-blur-sm">
          <Sparkles size={14} /> {d.fact}
        </div>
      )}

      <div className="flex flex-wrap gap-3 text-sm">
        <Meta value={d.ausdruecke.length} label="Ausdrücke" />
        <Meta value={d.sprecher} label="Sprecher" />
        <Meta value={d.bundesland} label="Region" />
        <Link
          to={`/lernen?dialekt=${d.id}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-app font-semibold hover:scale-[1.02] transition-transform"
        >
          <BookOpen size={16} /> Mit Karten lernen
        </Link>
      </div>
    </motion.section>
  );
}
