import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Search, Sparkles } from 'lucide-react';
import { getDialekt } from '../data/dialekte';
import { KATEGORIEN } from '../data/kategorien';
import { normalize } from '../lib/utils';
import { ExpressionCard } from '../components/ExpressionCard';
import { cn } from '../lib/utils';

export function DialektDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const d = getDialekt(id);

  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');

  if (!d) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🚧</div>
        <p className="text-muted mb-6">Dialekt nicht gefunden.</p>
        <Link to="/entdecken" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white font-semibold">
          <ArrowLeft size={16} /> Zur Übersicht
        </Link>
      </div>
    );
  }

  const usedCats = useMemo(() => {
    const ids = Array.from(new Set(d.ausdruecke.map((a) => a.kategorie)));
    return ids.map((id) => KATEGORIEN[id]).filter(Boolean);
  }, [d]);

  const filtered = useMemo(() => {
    const n = normalize(query);
    return d.ausdruecke.filter((a) => {
      if (cat !== 'all' && a.kategorie !== cat) return false;
      if (!n) return true;
      return normalize(a.ausdruck).includes(n)
        || normalize(a.hochdeutsch).includes(n)
        || normalize(a.bedeutung).includes(n);
    });
  }, [d, query, cat]);

  return (
    <div>
      {/* Header */}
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
            transition={{ type: 'spring', stiffness: 260, damping: 15, delay: .1 }}
            className="text-5xl sm:text-6xl drop-shadow-lg"
          >
            {d.flag}
          </motion.div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-none">
            {d.name}
          </h1>
        </div>

        <p className="text-base sm:text-lg opacity-95 mb-4">{d.region}</p>
        <p className="text-sm sm:text-base opacity-95 max-w-3xl leading-relaxed mb-6">{d.beschreibung}</p>

        {d.fact && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-xs font-medium mb-6 backdrop-blur-sm">
            <Sparkles size={14} /> {d.fact}
          </div>
        )}

        <div className="flex flex-wrap gap-3 text-sm">
          <Meta value={d.ausdruecke.length}  label="Ausdrücke" />
          <Meta value={d.sprecher}           label="Sprecher" />
          <Meta value={d.bundesland}         label="Region" />
          <Link
            to={`/lernen?dialekt=${d.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-app font-semibold hover:scale-[1.02] transition-transform"
          >
            <BookOpen size={16} /> Mit Karten lernen
          </Link>
        </div>
      </motion.section>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`In ${d.name} suchen…`}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-elev border border-app focus:outline-none focus:ring-4 transition-all text-app placeholder:text-muted"
            style={{ '--tw-ring-color': `${d.farbe}33`, borderColor: query ? d.farbe : undefined } as any}
          />
        </div>
      </div>

      {/* Category chips */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <Chip active={cat === 'all'} onClick={() => setCat('all')}>Alle</Chip>
        {usedCats.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)} color={d.farbe}>
            <span>{c.icon}</span> {c.label}
          </Chip>
        ))}
      </div>

      {/* Expression Grid */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="text-4xl mb-3">🔎</div>
            <p className="text-muted">Keine Ausdrücke gefunden.</p>
          </motion.div>
        ) : (
          <motion.div
            key={cat + query}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((a, i) => (
              <ExpressionCard key={a.id} ausdruck={a} dialekt={d} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Meta({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="px-3 py-2 rounded-xl bg-white/15 backdrop-blur-sm">
      <div className="font-bold text-base">{value}</div>
      <div className="text-[10px] uppercase tracking-[.1em] opacity-80">{label}</div>
    </div>
  );
}

function Chip({ children, active, onClick, color }: { children: React.ReactNode; active?: boolean; onClick: () => void; color?: string }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'px-4 py-1.5 rounded-full text-sm font-medium border transition-all inline-flex items-center gap-1.5',
        active
          ? 'text-white border-transparent shadow-md'
          : 'bg-elev border-app text-soft hover:border-strong hover:text-app'
      )}
      style={active && color ? { backgroundColor: color } : undefined}
    >
      {children}
    </motion.button>
  );
}
