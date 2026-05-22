import { motion } from 'framer-motion';
import { ALLE_AUSDRUECKE, DIALEKTE } from '../../data/dialekte';
import { SourceCard } from './SourceCard';

const ALL_OPTION = {
  title: 'Bunt gemischt',
  region: 'Alle Dialekte',
  desc: 'Lerne quer durch alle Regionen Deutschlands.',
  flag: '🌍',
  gradient: ['#8b5cf6', '#ec4899'] as [string, string],
  source: 'all'
};

interface Props {
  onStart: (source: string) => void;
}

export function SetupScreen({ onStart }: Props) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
          🃏 Karteikarten
        </h1>
        <p className="text-muted">
          Wähle eine Quelle. Klicke zum Umdrehen, bewerte mit 1/2/3 oder Buttons.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <SourceCard
          {...ALL_OPTION}
          count={ALLE_AUSDRUECKE.length}
          onClick={() => onStart('all')}
          index={0}
        />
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
