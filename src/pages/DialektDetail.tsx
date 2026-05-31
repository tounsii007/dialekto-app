import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getDialekt } from '../data/dialekte';
import { DialektHero } from './dialekt-detail/DialektHero';
import { DialektFilterBar } from './dialekt-detail/DialektFilterBar';
import { ExpressionGrid } from './dialekt-detail/ExpressionGrid';
import { useFilteredExpressions } from './dialekt-detail/useFilteredExpressions';

export function DialektDetail() {
  const { id } = useParams();
  const d = getDialekt(id);

  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');
  // Hooks müssen vor jedem early return stehen (react-hooks/rules-of-hooks).
  // Der Hook toleriert ein undefiniertes Dialekt-Objekt (→ leere Listen).
  const { usedCats, filtered } = useFilteredExpressions(d, query, cat);

  if (!d) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🚧</div>
        <p className="text-muted mb-6">Dialekt nicht gefunden.</p>
        <Link
          to="/entdecken"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white font-semibold"
        >
          <ArrowLeft size={16} /> Zur Übersicht
        </Link>
      </div>
    );
  }

  return (
    <div>
      <DialektHero d={d} />
      <DialektFilterBar
        d={d}
        query={query}
        onQueryChange={setQuery}
        cat={cat}
        onCatChange={setCat}
        usedCats={usedCats}
      />
      <ExpressionGrid filtered={filtered} dialekt={d} cat={cat} query={query} />
    </div>
  );
}
