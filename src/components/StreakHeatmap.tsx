import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';

const DAYS = 70; // ca. 10 Wochen

function dateKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function StreakHeatmap() {
  const activityDays = useStore(useShallow((s) => s.activityDays));
  const activitySet = useMemo(() => new Set(activityDays), [activityDays]);

  const cells = useMemo(() => {
    const out: { key: string; date: Date; active: boolean }[] = [];
    const today = new Date();
    for (let i = DAYS - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = dateKey(d);
      out.push({ key, date: d, active: activitySet.has(key) });
    }
    return out;
  }, [activitySet]);

  // Group into weeks of 7
  const weeks: (typeof cells)[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  const total = activityDays.length;
  const monthLabels = [
    'Jan',
    'Feb',
    'Mär',
    'Apr',
    'Mai',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Okt',
    'Nov',
    'Dez',
  ];

  return (
    <div className="rounded-2xl border border-app bg-elev p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-serif text-lg font-semibold text-app">Aktivität</div>
          <div className="text-xs text-muted">
            Letzte {DAYS} Tage · {total} aktive Tage
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <span>Weniger</span>
          {[0, 1, 2, 3].map((l) => (
            <span
              key={l}
              className="w-3 h-3 rounded-sm"
              style={{
                background:
                  l === 0
                    ? 'var(--bg-soft)'
                    : l === 1
                      ? 'rgb(167 139 250 / .35)'
                      : l === 2
                        ? 'rgb(139 92 246 / .65)'
                        : 'rgb(124 58 237)',
              }}
            />
          ))}
          <span>Mehr</span>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((cell, ci) => {
              const isToday = dateKey(new Date()) === cell.key;
              return (
                <motion.div
                  key={cell.key}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: (wi * 7 + ci) * 0.005, duration: 0.3 }}
                  className="w-3 h-3 rounded-sm relative group cursor-default"
                  style={{
                    background: cell.active ? 'rgb(124 58 237)' : 'var(--bg-soft)',
                    outline: isToday ? '1.5px solid rgb(167 139 250)' : 'none',
                    outlineOffset: '1px',
                  }}
                  title={`${cell.date.toLocaleDateString('de-DE')}${cell.active ? ' · aktiv' : ''}`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
