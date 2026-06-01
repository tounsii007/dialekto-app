import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { DIALEKTE } from '../data/dialekte';
import { DialektCard } from '../components/DialektCard';
import { normalize } from '../lib/utils';
import { useTranslation } from '../i18n/useTranslation';

export function Discover() {
  const [query, setQuery] = useState('');
  const { t } = useTranslation();

  const n = normalize(query);
  const items = DIALEKTE.filter(
    (d) =>
      !n ||
      normalize(d.name).includes(n) ||
      normalize(d.region).includes(n) ||
      normalize(d.bundesland).includes(n),
  );
  const totalExpr = DIALEKTE.reduce((s, d) => s + d.ausdruecke.length, 0);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
          {t('discover.title')}
        </h1>
        <p className="text-muted">
          {t('discover.subtitle', { regions: DIALEKTE.length, count: totalExpr })}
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
          placeholder={t('discover.search')}
          className="w-full pl-12 pr-4 py-3 rounded-2xl bg-elev border border-app focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/20 transition-all text-app placeholder:text-muted"
        />
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🤷</div>
          <p className="text-muted">{t('discover.noResults', { query })}</p>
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
