import { AnimatePresence, motion } from 'framer-motion';
import type { Dialekt } from '../../data/types';
import { ExpressionCard } from '../../components/ExpressionCard';

interface ExpressionGridProps {
  filtered: Dialekt['ausdruecke'];
  dialekt: Dialekt;
  cat: string;
  query: string;
}

export function ExpressionGrid({ filtered, dialekt, cat, query }: ExpressionGridProps) {
  return (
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
            <ExpressionCard key={a.id} ausdruck={a} dialekt={dialekt} index={i} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
