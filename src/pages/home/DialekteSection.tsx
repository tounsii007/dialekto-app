import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DIALEKTE } from '../../data/dialekte';
import { DialektCard } from '../../components/DialektCard';

export function DialekteSection() {
  return (
    <section>
      <div className="flex items-end justify-between mb-6 flex-wrap gap-2">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-app">
            Alle Dialekte
          </h2>
          <p className="text-sm text-muted mt-1">
            Wähle eine Region, um Ausdrücke und Bedeutungen zu erkunden.
          </p>
        </div>
        <Link
          to="/entdecken"
          className="text-sm text-app font-semibold inline-flex items-center gap-1 group hover:text-violet-500 transition-colors"
        >
          Alle ansehen{' '}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {DIALEKTE.map((d, i) => (
          <DialektCard key={d.id} dialekt={d} index={i} />
        ))}
      </div>
    </section>
  );
}
