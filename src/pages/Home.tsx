import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Sparkles, BookOpen, Target, Volume2, ArrowUpRight,
  Flame, Heart, Trophy, Zap, Brain
} from 'lucide-react';
import { DIALEKTE, ALLE_AUSDRUECKE } from '../data/dialekte';
import { useStore, useLernStats } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';
import { pickSeeded, getDailySeed, speak } from '../lib/utils';
import { DialektCard } from '../components/DialektCard';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { Badge } from '../components/ui/Badge';
import { getAchievementState } from '../lib/achievements';

export function Home() {
  const stats = useLernStats();
  const streak = useStore((s) => s.streak.count);
  const favoritenCount = useStore((s) => s.favoriten.length);
  const quizCount = useStore((s) => s.quizHistory.length);
  const quizAccuracy = useStore((s) => s.lernStats.total === 0 ? 0 : Math.round((s.lernStats.korrekt / s.lernStats.total) * 100));
  const distinctDialekte = useStore(useShallow((s) => new Set(Object.keys(s.gelernt).map(k => k.split('.')[0])).size));

  const totalExpressions = ALLE_AUSDRUECKE.length;
  const navigate = useNavigate();
  const daily = pickSeeded(ALLE_AUSDRUECKE, getDailySeed());

  const ach = getAchievementState({
    gelernt: stats.gelernt,
    favoriten: favoritenCount,
    streak,
    quizAccuracy,
    quizCount,
    distinctDialekte
  });
  const unlockedCount = ach.filter(a => a.unlocked).length;

  return (
    <div className="space-y-12">
      {/* Hero */}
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
            <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }} className="block">
              Lerne Dialekte
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }} className="block">
              aus ganz <em className="not-italic text-gradient">Deutschland</em>.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .25 }}
            className="text-base sm:text-lg text-soft max-w-2xl mb-8 leading-relaxed"
          >
            Vom Frankfurter <em className="italic font-serif text-app">„Ei guude"</em> bis zum Wiener <em className="italic font-serif text-app">„Schmäh"</em>: Tauche ein in authentische Ausdrücke, lerne mit Karteikarten und teste dich im Quiz — alles erklärt auf Hochdeutsch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .35 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <Link to="/entdecken" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 text-white font-semibold shadow-lg shadow-violet-500/40 hover:shadow-xl hover:shadow-violet-500/60 hover:-translate-y-0.5 transition-all">
              Dialekte entdecken
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/lernen" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-elev border border-app text-app font-semibold hover:bg-soft hover:-translate-y-0.5 hover:border-strong transition-all">
              <BookOpen size={18} /> Karteikarten lernen
            </Link>
            <Link to="/quiz" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-soft font-semibold hover:bg-soft transition-colors">
              <Target size={18} /> Quiz starten
            </Link>
          </motion.div>

          {/* Hero stats with animated counters */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.45 } } }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4"
          >
            <Stat label="Dialekte"      value={DIALEKTE.length} />
            <Stat label="Ausdrücke"     value={totalExpressions} />
            <Stat label="Gelernt"       value={stats.gelernt} />
            <Stat label="Streak"        value={streak} suffix={streak > 0 ? '🔥' : ''} />
          </motion.div>
        </div>

        {/* Floating preview cards */}
        <div className="relative h-[480px] hidden lg:block">
          {[
            { name: 'Hessisch',   color: '#e63946', expr: 'Ei guude!', meaning: 'Hallo!',                       x: 60,  y: 0,   r: 4 },
            { name: 'Berlinisch', color: '#f4a261', expr: 'Icke',      meaning: 'Ich',                          x: -40, y: 120, r: -3 },
            { name: 'Bayerisch',  color: '#0077b6', expr: 'Servus',    meaning: 'Hallo / Tschüss',              x: 80,  y: 240, r: 2.5 },
            { name: 'Kölsch',     color: '#ef476f', expr: 'Alaaf!',    meaning: 'Karnevalsruf',                 x: -10, y: 360, r: -2 }
          ].map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: .9, rotate: c.r }}
              animate={{ opacity: 1, scale: 1, rotate: c.r, y: [c.y, c.y - 14, c.y] }}
              transition={{
                opacity: { delay: .4 + i * 0.1, duration: .5 },
                scale: { delay: .4 + i * 0.1, duration: .5 },
                y: { repeat: Infinity, duration: 5 + i, ease: 'easeInOut', delay: i * .4 }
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
      </section>

      {/* Bento grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Daily Expression — spans 2 cols */}
        {daily && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .1 }}
            whileHover={{ y: -4 }}
            onClick={() => navigate(`/dialekt/${daily.dialektId}`)}
            className="md:col-span-2 relative text-left rounded-3xl p-8 text-white overflow-hidden min-h-[260px]"
            style={{ background: `linear-gradient(135deg, ${daily.dialektGradient[0]}, ${daily.dialektGradient[1]})` }}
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
              <p className="text-sm opacity-90 max-w-2xl leading-relaxed mb-auto line-clamp-2">{daily.bedeutung}</p>
              <div className="flex items-center justify-between mt-6 flex-wrap gap-3">
                <span className="text-sm opacity-90 flex items-center gap-2">
                  <span className="text-xl">{daily.dialektFlag}</span> {daily.dialektName}
                </span>
                <div className="flex gap-2">
                  <span
                    role="button"
                    onClick={(e) => { e.stopPropagation(); speak(daily.ausdruck); }}
                    className="w-10 h-10 grid place-items-center rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur transition-colors cursor-pointer"
                  >
                    <Volume2 size={18} />
                  </span>
                  <span className="w-10 h-10 grid place-items-center rounded-xl bg-white/20">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </div>
          </motion.button>
        )}

        {/* Streak tile */}
        <BentoCard
          to="/favoriten"
          delay={0.15}
          color="#fb5607"
          icon={<Flame size={20} />}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Streak</div>
          <div className="font-serif text-5xl font-semibold text-app leading-none">
            <AnimatedCounter value={streak} duration={1.2} />
            <span className="text-2xl ml-1">🔥</span>
          </div>
          <div className="text-xs text-muted mt-2">
            {streak === 0 ? 'Starte heute deinen Streak' : `${streak} ${streak === 1 ? 'Tag' : 'Tage'} in Folge`}
          </div>
        </BentoCard>

        {/* Achievements tile */}
        <BentoCard
          to="/favoriten"
          delay={0.2}
          color="#a78bfa"
          icon={<Trophy size={20} />}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Achievements</div>
          <div className="font-serif text-5xl font-semibold leading-none text-gradient">
            <AnimatedCounter value={unlockedCount} />
            <span className="text-2xl text-muted ml-1">/ {ach.length}</span>
          </div>
          <div className="text-xs text-muted mt-2">Freigeschaltete Erfolge</div>
        </BentoCard>

        {/* Accuracy tile */}
        <BentoCard
          to="/quiz"
          delay={0.25}
          color="#06d6a0"
          icon={<Target size={20} />}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Quiz-Genauigkeit</div>
          <div className="font-serif text-5xl font-semibold text-app leading-none">
            <AnimatedCounter value={quizAccuracy} suffix="%" />
          </div>
          <div className="text-xs text-muted mt-2">
            {quizCount === 0 ? 'Noch kein Quiz' : `${quizCount} Quiz${quizCount === 1 ? '' : 'ze'} absolviert`}
          </div>
        </BentoCard>

        {/* Total learned */}
        <BentoCard
          to="/lernen"
          delay={0.3}
          color="#ec4899"
          icon={<Brain size={20} />}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Gelernt</div>
          <div className="font-serif text-5xl font-semibold text-app leading-none">
            <AnimatedCounter value={stats.gelernt} />
          </div>
          <div className="text-xs text-muted mt-2">
            von {totalExpressions} Ausdrücken
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-soft overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((stats.gelernt / totalExpressions) * 100, 100)}%` }}
              transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500"
            />
          </div>
        </BentoCard>

        {/* Favoriten */}
        <BentoCard
          to="/favoriten"
          delay={0.35}
          color="#f43f5e"
          icon={<Heart size={20} />}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted mb-1">Favoriten</div>
          <div className="font-serif text-5xl font-semibold text-app leading-none">
            <AnimatedCounter value={favoritenCount} />
          </div>
          <div className="text-xs text-muted mt-2">
            {favoritenCount === 0 ? 'Markiere ♡-Ausdrücke' : 'gespeicherte Ausdrücke'}
          </div>
        </BentoCard>
      </section>

      {/* Dialekt grid */}
      <section>
        <div className="flex items-end justify-between mb-6 flex-wrap gap-2">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-app">Alle Dialekte</h2>
            <p className="text-sm text-muted mt-1">Wähle eine Region, um Ausdrücke und Bedeutungen zu erkunden.</p>
          </div>
          <Link to="/entdecken" className="text-sm text-app font-semibold inline-flex items-center gap-1 group hover:text-violet-500 transition-colors">
            Alle ansehen <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {DIALEKTE.map((d, i) => <DialektCard key={d.id} dialekt={d} index={i} />)}
        </div>
      </section>

      {/* Features + Shortcuts split */}
      <section className="grid md:grid-cols-2 gap-5">
        <SpotlightCard color="#a78bfa" className="rounded-3xl border border-app bg-elev p-7">
          <h3 className="font-serif text-2xl font-semibold mb-5 text-app flex items-center gap-2">
            <Zap size={20} className="text-violet-500" />
            Was du hier kannst
          </h3>
          <ul className="space-y-4">
            <Feature icon="📖" title="Ausdrücke entdecken" text={`Browse durch ${totalExpressions} authentische Wörter aus 12 Regionen.`} />
            <Feature icon="🃏" title="Karteikarten" text="3D-Flip-Karten mit Bewertung — wie Anki, nur schöner." />
            <Feature icon="🎯" title="Quiz" text="Drei Modi: Dialekt→HD, HD→Dialekt, Region erraten." />
            <Feature icon="🔊" title="Aussprache" text="Höre dir Ausdrücke per Browser-Sprachsynthese vor." />
            <Feature icon="🏆" title="Achievements & Streak" text="Schalte 11 Erfolge frei und halte deinen Lern-Streak." />
          </ul>
        </SpotlightCard>

        <SpotlightCard color="#ec4899" className="rounded-3xl border border-app bg-elev p-7">
          <h3 className="font-serif text-2xl font-semibold mb-5 text-app flex items-center gap-2">
            <Sparkles size={20} className="text-pink-500" />
            Power-Shortcuts
          </h3>
          <ul className="space-y-3 text-sm">
            <Shortcut keys={['⌘', 'K']} text="Command Palette öffnen" />
            <Shortcut keys={['/']} text="Suche schnell öffnen" />
            <Shortcut keys={['Esc']} text="Modal schließen" />
            <Shortcut keys={['Space']} text="Karteikarte umdrehen" />
            <Shortcut keys={['1','2','3']} text="Karten bewerten / Quiz" />
            <Shortcut keys={['←','→']} text="Karteikarten-Navigation" />
          </ul>
        </SpotlightCard>
      </section>
    </div>
  );
}

function Stat({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
      <div className="font-serif text-3xl sm:text-4xl font-semibold text-gradient leading-none">
        <AnimatedCounter value={value} duration={1.4} />{suffix}
      </div>
      <div className="text-[10px] uppercase tracking-[.16em] text-muted font-medium mt-2">
        {label}
      </div>
    </motion.div>
  );
}

function BentoCard({
  to, color, icon, delay, children
}: { to: string; color: string; icon: React.ReactNode; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
      whileHover={{ y: -4 }}
    >
      <Link to={to} className="block h-full">
        <SpotlightCard color={color} intensity={0.22} className="rounded-3xl border border-app bg-elev p-6 h-full transition-colors hover:border-strong">
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-xl grid place-items-center text-white shadow-md"
              style={{ background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 60%, #000))` }}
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

function Feature({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-9 h-9 rounded-xl bg-soft border border-app grid place-items-center text-base shrink-0">{icon}</span>
      <div>
        <div className="font-semibold text-sm text-app">{title}</div>
        <div className="text-xs text-soft mt-0.5 leading-relaxed">{text}</div>
      </div>
    </li>
  );
}

function Shortcut({ keys, text }: { keys: string[]; text: string }) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-soft">{text}</span>
      <div className="flex gap-1.5">
        {keys.map((k) => (
          <kbd key={k} className="px-2 py-1 text-[11px] font-mono rounded-md bg-soft border border-app text-app font-semibold">
            {k}
          </kbd>
        ))}
      </div>
    </li>
  );
}
