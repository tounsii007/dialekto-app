import { motion } from 'framer-motion';
import { DIALEKTE } from '../../data/dialekte';
import { QUIZ_LENGTH, type Direction } from './types';

interface ModeOption {
  title: string;
  desc: string;
  flag: string;
  gradient: [string, string];
  direction: Direction;
}

const MODES: ModeOption[] = [
  {
    title: 'Dialekt → Hochdeutsch',
    desc: 'Was bedeutet der Dialekt-Ausdruck?',
    flag: '🌍',
    gradient: ['#8b5cf6', '#ec4899'],
    direction: 'dial->hd'
  },
  {
    title: 'Hochdeutsch → Dialekt',
    desc: 'Welcher Dialekt-Ausdruck passt zur Bedeutung?',
    flag: '🔄',
    gradient: ['#06d6a0', '#1b9aaa'],
    direction: 'hd->dial'
  },
  {
    title: 'Region erraten',
    desc: 'Aus welcher Region stammt dieser Ausdruck?',
    flag: '🗺️',
    gradient: ['#fb5607', '#ffbe0b'],
    direction: 'guess-region'
  }
];

interface Props {
  onStart: (source: string, direction: Direction) => void;
  accuracy: number;
}

export function QuizSetupScreen({ onStart, accuracy }: Props) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-app mb-2">
          🎯 Quiz
        </h1>
        <p className="text-muted">
          {QUIZ_LENGTH} Fragen pro Quiz · Genauigkeit gesamt:{' '}
          <span className="font-semibold text-app">{accuracy}%</span>
        </p>
      </motion.div>

      <h2 className="font-serif text-2xl font-semibold text-app mb-4">
        Spielmodus wählen
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {MODES.map((m, i) => (
          <motion.button
            key={m.direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            onClick={() => onStart('all', m.direction)}
            className="relative text-left rounded-3xl overflow-hidden p-7 border border-app bg-elev hover:border-strong transition-colors"
          >
            <div
              className="absolute inset-0 opacity-[0.1] hover:opacity-[0.2] transition"
              style={{ background: `linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})` }}
            />
            <div className="relative">
              <div className="text-4xl mb-4">{m.flag}</div>
              <h3 className="font-serif text-xl font-semibold text-app mb-1">{m.title}</h3>
              <p className="text-sm text-soft">{m.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <h2 className="font-serif text-2xl font-semibold text-app mb-4">
        Oder zu einem Dialekt
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {DIALEKTE.map((d, i) => (
          <motion.button
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ y: -4 }}
            onClick={() => onStart(d.id, 'dial->hd')}
            className="relative text-left rounded-3xl overflow-hidden p-6 border border-app bg-elev hover:border-strong transition-colors"
          >
            <div
              className="absolute inset-0 opacity-[0.08] hover:opacity-[0.16] transition"
              style={{ background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})` }}
            />
            <div className="relative">
              <div className="text-3xl mb-3">{d.flag}</div>
              <h3 className="font-serif text-lg font-semibold text-app mb-1">{d.name}</h3>
              <p className="text-xs text-muted">{d.ausdruecke.length} Fragen möglich</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
