import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BookOpen, Target } from 'lucide-react';
import { DIALEKTE, ALLE_AUSDRUECKE } from '../../data/dialekte';
import { Badge } from '../../components/ui/Badge';
import { Stat } from './Stat';

interface PreviewCard {
  name: string;
  color: string;
  expr: string;
  meaning: string;
  x: number;
  y: number;
  r: number;
}

const PREVIEW_CARDS: PreviewCard[] = [
  { name: 'Hessisch',   color: '#e63946', expr: 'Ei guude!', meaning: 'Hallo!',                  x: 60,  y: 0,   r: 4 },
  { name: 'Berlinisch', color: '#f4a261', expr: 'Icke',      meaning: 'Ich',                     x: -40, y: 120, r: -3 },
  { name: 'Bayerisch',  color: '#0077b6', expr: 'Servus',    meaning: 'Hallo / Tschüss',         x: 80,  y: 240, r: 2.5 },
  { name: 'Kölsch',     color: '#ef476f', expr: 'Alaaf!',    meaning: 'Karnevalsruf',            x: -10, y: 360, r: -2 }
];

interface HeroStats {
  gelernt: number;
  streak: number;
}

export function HeroSection({ stats }: { stats: HeroStats }) {
  const totalExpressions = ALLE_AUSDRUECKE.length;

  return (
    <section className="grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center pt-6 sm:pt-10">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/15 to-violet-500/15 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-[.1em] mb-6"
        >
          <Sparkles size={13} className="text-violet-500" /> Deutsche Sprachvielfalt entdecken
        </motion.div>

        <h1 className="font-serif text-[2.5rem] sm:text-6xl lg:text-[5rem] font-medium tracking-tight leading-[1.02] text-app mb-6">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="block"
          >
            Lerne Dialekte
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="block"
          >
            aus ganz <em className="not-italic text-gradient">Deutschland</em>.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-base sm:text-lg text-soft max-w-2xl mb-8 leading-relaxed"
        >
          Vom Frankfurter <em className="italic font-serif text-app">„Ei guude"</em> bis zum Wiener <em className="italic font-serif text-app">„Schmäh"</em>: Tauche ein in authentische Ausdrücke, lerne mit Karteikarten und teste dich im Quiz — alles erklärt auf Hochdeutsch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          <Link
            to="/entdecken"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 text-white font-semibold shadow-lg shadow-violet-500/40 hover:shadow-xl hover:shadow-violet-500/60 hover:-translate-y-0.5 transition-all"
          >
            Dialekte entdecken
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/lernen"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-elev border border-app text-app font-semibold hover:bg-soft hover:-translate-y-0.5 hover:border-strong transition-all"
          >
            <BookOpen size={18} /> Karteikarten lernen
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-soft font-semibold hover:bg-soft transition-colors"
          >
            <Target size={18} /> Quiz starten
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.45 } }
          }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4"
        >
          <Stat label="Dialekte"  value={DIALEKTE.length} />
          <Stat label="Ausdrücke" value={totalExpressions} />
          <Stat label="Gelernt"   value={stats.gelernt} />
          <Stat label="Streak"    value={stats.streak} suffix={stats.streak > 0 ? '🔥' : ''} />
        </motion.div>
      </div>

      <FloatingPreview />
    </section>
  );
}

function FloatingPreview() {
  return (
    <div className="relative h-[480px] hidden lg:block">
      {PREVIEW_CARDS.map((c, i) => (
        <motion.div
          key={c.name}
          initial={{ opacity: 0, scale: 0.9, rotate: c.r }}
          animate={{ opacity: 1, scale: 1, rotate: c.r, y: [c.y, c.y - 14, c.y] }}
          transition={{
            opacity: { delay: 0.4 + i * 0.1, duration: 0.5 },
            scale:   { delay: 0.4 + i * 0.1, duration: 0.5 },
            y:       { repeat: Infinity, duration: 5 + i, ease: 'easeInOut', delay: i * 0.4 }
          }}
          style={{ left: c.x, top: c.y, transformOrigin: 'center' }}
          className="absolute glass-strong border border-app rounded-3xl shadow-xl p-5 w-72 z-0"
        >
          <Badge color={c.color} className="mb-3">{c.name}</Badge>
          <div className="font-serif text-2xl font-semibold tracking-tight text-app mb-1">{c.expr}</div>
          <div className="text-sm text-muted">{c.meaning}</div>
        </motion.div>
      ))}
    </div>
  );
}
