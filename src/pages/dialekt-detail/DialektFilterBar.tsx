import { Search } from 'lucide-react';
import type { Dialekt } from '../../data/types';
import { Chip } from './Chip';

interface DialektFilterBarProps {
  d: Dialekt;
  query: string;
  onQueryChange: (q: string) => void;
  cat: string;
  onCatChange: (c: string) => void;
  usedCats: { id: string; icon: string; label: string }[];
}

export function DialektFilterBar({
  d,
  query,
  onQueryChange,
  cat,
  onCatChange,
  usedCats,
}: DialektFilterBarProps) {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
          />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={`In ${d.name} suchen…`}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-elev border border-app focus:outline-none focus:ring-4 transition-all text-app placeholder:text-muted"
            style={
              {
                '--tw-ring-color': `${d.farbe}33`,
                borderColor: query ? d.farbe : undefined,
              } as React.CSSProperties
            }
          />
        </div>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        <Chip active={cat === 'all'} onClick={() => onCatChange('all')}>
          Alle
        </Chip>
        {usedCats.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => onCatChange(c.id)} color={d.farbe}>
            <span>{c.icon}</span> {c.label}
          </Chip>
        ))}
      </div>
    </>
  );
}
