import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

interface QuizHistoryEntry {
  score: number;
  total: number;
  dialektId: string;
  date: number;
}

interface QuizHistoryCardProps {
  history: QuizHistoryEntry[];
}

const PCT_GOOD = 70;
const PCT_OK = 50;
const COLOR_GOOD = '#10b981';
const COLOR_OK = '#f59e0b';
const COLOR_BAD = '#ef4444';

const dateFormatter = new Intl.DateTimeFormat('de-DE');

function colorForScore(pct: number): string {
  if (pct >= PCT_GOOD) return COLOR_GOOD;
  if (pct >= PCT_OK) return COLOR_OK;
  return COLOR_BAD;
}

function EmptyState() {
  return (
    <div className="text-center py-8 text-muted text-sm">
      <Target size={24} className="mx-auto mb-2 opacity-50" />
      Noch kein Quiz absolviert.
    </div>
  );
}

function QuizHistoryRow({ entry, index }: { entry: QuizHistoryEntry; index: number }) {
  const pct = Math.round((entry.score / entry.total) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      className="flex items-center justify-between p-2.5 rounded-xl bg-soft"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 grid place-items-center rounded-lg font-mono text-xs font-bold text-white"
          style={{ background: colorForScore(pct) }}
        >
          {pct}%
        </div>
        <div>
          <div className="text-xs font-semibold text-app">
            {entry.score} / {entry.total}
          </div>
          <div className="text-[10px] text-muted">{dateFormatter.format(entry.date)}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function QuizHistoryCard({ history }: QuizHistoryCardProps) {
  return (
    <div className="rounded-2xl border border-app bg-elev p-5">
      <h3 className="font-serif text-lg font-semibold text-app mb-1">Letzte Quizze</h3>
      <p className="text-xs text-muted mb-4">Deine letzten 7 Versuche</p>
      {history.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-2">
          {history.map((entry, i) => (
            <QuizHistoryRow key={entry.date} entry={entry} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
