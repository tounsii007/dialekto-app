import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Volume2, Sparkles } from 'lucide-react';
import { ALLE_AUSDRUECKE, DIALEKTE, getDialekt } from '../data/dialekte';
import type { AusdruckMitDialekt } from '../data/types';
import { shuffle, speak } from '../lib/utils';
import { useStore } from '../store/useStore';
import { toast } from '../components/ui/Toaster';
import { cn } from '../lib/utils';
import { celebrate } from '../lib/confetti';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

interface Session {
  source: string;
  title: string;
  cards: AusdruckMitDialekt[];
  idx: number;
  flipped: boolean;
  rated: { easy: number; med: number; hard: number };
}

export function Learn() {
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState<Session | null>(null);
  const setLernstand = useStore((s) => s.setLernstand);

  const startSession = useCallback((source: string) => {
    let cards: AusdruckMitDialekt[] = [];
    let title = '';
    if (source === 'all') {
      cards = ALLE_AUSDRUECKE.slice();
      title = 'Alle Dialekte';
    } else {
      const d = getDialekt(source);
      if (!d) return;
      cards = d.ausdruecke.map((a) => ({
        ...a,
        dialektId: d.id, dialektName: d.name, dialektFlag: d.flag,
        dialektFarbe: d.farbe, dialektGradient: d.gradient
      }));
      title = d.name;
    }
    setSession({
      source, title, cards: shuffle(cards), idx: 0, flipped: false,
      rated: { easy: 0, med: 0, hard: 0 }
    });
  }, []);

  // Auto-start with ?dialekt=
  useEffect(() => {
    const d = searchParams.get('dialekt');
    if (d) startSession(d);
  }, [searchParams, startSession]);

  const flip = useCallback(() => {
    setSession((s) => s ? { ...s, flipped: !s.flipped } : s);
  }, []);

  const rate = useCallback((stand: 1 | 2 | 3) => {
    setSession((s) => {
      if (!s) return s;
      const c = s.cards[s.idx];
      setLernstand(c.dialektId, c.id, stand);
      const rated = { ...s.rated };
      if (stand === 3) rated.easy++;
      else if (stand === 2) rated.med++;
      else rated.hard++;
      return { ...s, idx: s.idx + 1, flipped: false, rated };
    });
  }, [setLernstand]);

  const prev = useCallback(() => {
    setSession((s) => s && s.idx > 0 ? { ...s, idx: s.idx - 1, flipped: false } : s);
  }, []);

  // Keyboard
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!session) return;
      const t = (e.target as HTMLElement)?.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA') return;
      if (session.idx >= session.cards.length) return;
      if (e.key === ' ') { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowLeft')  prev();
      else if (e.key === 'ArrowRight') session.flipped && rate(3);
      else if (e.key === '1') rate(1);
      else if (e.key === '2') rate(2);
      else if (e.key === '3') rate(3);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, flip, prev, rate]);

  if (!session) return <SetupScreen onStart={startSession} />;

  if (session.idx >= session.cards.length) {
    return <SummaryScreen session={session} onRestart={() => startSession(session.source)} onBack={() => setSession(null)} />;
  }

  return <FlashcardScreen session={session} onFlip={flip} onRate={rate} onPrev={prev} onBack={() => setSession(null)} />;
}

function SetupScreen({ onStart }: { onStart: (source: string) => void }) {
  const allOption = {
    title: 'Bunt gemischt',
    region: 'Alle Dialekte',
    desc: 'Lerne quer durch alle Regionen Deutschlands.',
    flag: '🌍',
    count: ALLE_AUSDRUECKE.length,
    gradient: ['#8b5cf6', '#ec4899'] as [string, string],
    source: 'all'
  };
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">🃏 Karteikarten</h1>
        <p className="text-muted">Wähle eine Quelle. Klicke zum Umdrehen, bewerte mit 1/2/3 oder Buttons.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <SourceCard {...allOption} onClick={() => onStart('all')} index={0} />
        {DIALEKTE.map((d, i) => (
          <SourceCard
            key={d.id}
            title={d.name}
            region={d.region}
            desc={`Lerne die wichtigsten Ausdrücke aus ${d.bundesland}.`}
            flag={d.flag}
            count={d.ausdruecke.length}
            gradient={d.gradient}
            source={d.id}
            onClick={() => onStart(d.id)}
            index={i + 1}
          />
        ))}
      </div>
    </div>
  );
}

function SourceCard({ title, region, desc, flag, count, gradient, onClick, index }: {
  title: string; region: string; desc: string; flag: string; count: number;
  gradient: [string, string]; source: string; onClick: () => void; index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .4, delay: index * .04 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative text-left rounded-3xl overflow-hidden border border-app bg-elev hover:border-strong p-6"
    >
      <div className="absolute inset-0 opacity-[0.08] group-hover:opacity-[0.18] transition-opacity"
           style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }} />
      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full opacity-25 group-hover:opacity-45 transition-opacity blur-2xl"
           style={{ background: `radial-gradient(circle, ${gradient[0]}, transparent 70%)` }} />
      <div className="relative">
        <div className="text-4xl mb-4 drop-shadow-md">{flag}</div>
        <h3 className="font-serif text-2xl font-semibold text-app mb-1">{title}</h3>
        <p className="text-xs uppercase tracking-[.12em] text-muted mb-3">{region}</p>
        <p className="text-sm text-soft line-clamp-2 mb-5">{desc}</p>
        <div className="flex justify-between items-center pt-4 border-t border-app">
          <span className="font-mono font-semibold text-sm" style={{ color: gradient[0] }}>{count} Karten</span>
          <span className="w-9 h-9 grid place-items-center rounded-full text-white shadow-md group-hover:translate-x-1 transition-transform"
                style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}>
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function FlashcardScreen({ session, onFlip, onRate, onPrev, onBack }: {
  session: Session;
  onFlip: () => void;
  onRate: (stand: 1 | 2 | 3) => void;
  onPrev: () => void;
  onBack: () => void;
}) {
  const c = session.cards[session.idx];
  const total = session.cards.length;
  const progress = (session.idx / total) * 100;
  const isFavorit = useStore((s) => s.isFavorit(c.dialektId, c.id));
  const toggleFavorit = useStore((s) => s.toggleFavorit);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-sm text-soft hover:text-app inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-soft">
          <ArrowLeft size={14} /> Auswahl
        </button>
        <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: .5, ease: 'easeOut' }}
          />
        </div>
        <span className="text-sm font-mono text-muted tabular-nums">{session.idx + 1} / {total}</span>
      </div>

      {/* Card */}
      <div className="relative h-[420px] perspective-1000 mb-6">
        <motion.div
          className="absolute inset-0 cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: session.flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 18 }}
          onClick={onFlip}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-3xl shadow-2xl bg-elev border border-app p-8 flex flex-col items-center justify-center text-center backface-hidden"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <div className="text-[10px] uppercase tracking-[.18em] text-muted mb-3 font-bold">
              {c.dialektFlag} {c.dialektName}
            </div>
            <div className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-app mb-3">
              {c.ausdruck}
            </div>
            <div className="text-sm text-muted absolute bottom-6">Klicken oder Leertaste zum Umdrehen</div>
          </div>
          {/* Back */}
          <div
            className="absolute inset-0 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center text-center text-white"
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              background: `linear-gradient(135deg, ${c.dialektGradient[0]}, ${c.dialektGradient[1]})`
            }}
          >
            <div className="text-[10px] uppercase tracking-[.18em] opacity-70 mb-3 font-bold">Bedeutung</div>
            <div className="font-serif text-3xl sm:text-4xl font-medium mb-4">{c.hochdeutsch}</div>
            <div className="text-sm sm:text-base opacity-95 max-w-md leading-relaxed">{c.bedeutung}</div>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <button
          onClick={onPrev}
          disabled={session.idx === 0}
          className="w-12 h-12 grid place-items-center rounded-full bg-elev border border-app hover:border-strong disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex gap-2">
          <RateButton variant="hard" onClick={() => onRate(1)}>Schwer</RateButton>
          <RateButton variant="med" onClick={() => onRate(2)}>Mittel</RateButton>
          <RateButton variant="easy" onClick={() => onRate(3)}>Leicht</RateButton>
        </div>
        <button
          onClick={() => speak(c.ausdruck)}
          className="w-12 h-12 grid place-items-center rounded-full bg-elev border border-app hover:border-strong hover:-translate-y-0.5 transition-all"
        >
          <Volume2 size={18} />
        </button>
      </div>

      <div className="text-center">
        <button
          onClick={() => {
            const added = toggleFavorit(c.dialektId, c.id);
            toast(added ? 'Zu Favoriten hinzugefügt ♥' : 'Aus Favoriten entfernt', 'success');
          }}
          className={cn(
            'inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full transition-colors',
            isFavorit ? 'text-rose-500 bg-rose-500/10' : 'text-muted hover:text-app hover:bg-soft'
          )}
        >
          <Heart size={14} className={isFavorit ? 'fill-rose-500' : ''} />
          {isFavorit ? 'Favorit' : 'Zu Favoriten'}
        </button>
      </div>
    </div>
  );
}

function RateButton({ variant, onClick, children }: { variant: 'hard' | 'med' | 'easy'; onClick: () => void; children: React.ReactNode }) {
  const cls = {
    hard: 'hover:bg-rose-500 hover:text-white hover:border-rose-500',
    med:  'hover:bg-amber-500 hover:text-white hover:border-amber-500',
    easy: 'hover:bg-emerald-500 hover:text-white hover:border-emerald-500'
  }[variant];
  return (
    <motion.button
      whileTap={{ scale: .92 }}
      onClick={onClick}
      className={cn('px-5 py-2.5 rounded-full border border-app bg-elev font-semibold text-sm transition-colors', cls)}
    >
      {children}
    </motion.button>
  );
}

function SummaryScreen({ session, onRestart, onBack }: { session: Session; onRestart: () => void; onBack: () => void }) {
  const total = session.cards.length;
  const triggered = useRef(false);
  useEffect(() => {
    if (triggered.current) return;
    triggered.current = true;
    if (session.rated.easy > session.rated.hard) celebrate('medium');
    else celebrate('small');
  }, [session.rated]);

  return (
    <div className="max-w-xl mx-auto text-center py-12">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="text-7xl mb-6 inline-block"
      >
        🎉
      </motion.div>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-3">Session abgeschlossen!</h1>
      <p className="text-soft mb-8">Du hast {total} Karten zu <strong>{session.title}</strong> durchgearbeitet.</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <SummaryStat label="Leicht ✓" value={session.rated.easy} color="emerald" />
        <SummaryStat label="Mittel" value={session.rated.med} color="amber" />
        <SummaryStat label="Schwer" value={session.rated.hard} color="rose" />
      </div>

      <div className="flex gap-3 justify-center flex-wrap">
        <button onClick={onRestart} className="px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/40 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2">
          <Sparkles size={16} /> Nochmal lernen
        </button>
        <button onClick={onBack} className="px-6 py-3 rounded-full bg-elev border border-app font-semibold text-app hover:bg-soft hover:border-strong transition-colors">
          Andere Quelle
        </button>
      </div>
    </div>
  );
}

function SummaryStat({ label, value, color }: { label: string; value: number; color: 'emerald' | 'amber' | 'rose' }) {
  const cls = {
    emerald: 'text-emerald-500',
    amber:   'text-amber-500',
    rose:    'text-rose-500'
  }[color];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + (color === 'emerald' ? 0 : color === 'amber' ? 0.05 : 0.1) }}
      className="rounded-2xl border border-app bg-elev p-5"
    >
      <div className={cn('font-serif text-3xl font-semibold', cls)}>
        <AnimatedCounter value={value} duration={1.2} />
      </div>
      <div className="text-xs text-muted mt-1">{label}</div>
    </motion.div>
  );
}
