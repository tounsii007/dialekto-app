import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { DIALEKTE } from '../data/dialekte';
import { DialektCard } from '../components/DialektCard';
import { normalize } from '../lib/utils';

export function Discover() {
  const [query, setQuery] = useState('');

  const n = normalize(query);
  const items = DIALEKTE.filter(
    (d) =>
      !n ||
      normalize(d.name).includes(n) ||
      normalize(d.region).includes(n) ||
      normalize(d.bundesland).includes(n),
  );

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
          Dialekte entdecken
        </h1>
        <p className="text-muted">
          {DIALEKTE.length} Regionen mit zusammen{' '}
          {DIALEKTE.reduce((s, d) => s + d.ausdruecke.length, 0)} Ausdrücken. Filtere nach Region
          oder Bundesland.
        </p>
      </motion.div>

      <div className="relative mb-8 max-w-xl">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suche nach Dialekt, Region, Bundesland…"
          className="w-full pl-12 pr-4 py-3 rounded-2xl bg-elev border border-app focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/20 transition-all text-app placeholder:text-muted"
        />
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🤷</div>
          <p className="text-muted">Keine Dialekte für „{query}" gefunden.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((d, i) => (
            <DialektCard key={d.id} dialekt={d} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
