import { DIALEKTE, getDialekt, ALLE_AUSDRUECKE } from '../../data/dialekte';
import type { AusdruckMitDialekt } from '../../data/types';
import { shuffle } from '../../lib/utils';
import type { Direction, Question } from './types';

const WRONG_OPTIONS = 3;

export function getPoolForSource(source: string): AusdruckMitDialekt[] {
  if (source === 'all') return ALLE_AUSDRUECKE;
  const d = getDialekt(source);
  if (!d) return [];
  return d.ausdruecke.map((a) => ({
    ...a,
    dialektId: d.id,
    dialektName: d.name,
    dialektFlag: d.flag,
    dialektFarbe: d.farbe,
    dialektGradient: d.gradient,
  }));
}

export function buildQuestion(
  item: AusdruckMitDialekt,
  pool: AusdruckMitDialekt[],
  direction: Direction,
): Question {
  const wrong = shuffle(pool.filter((p) => p.id !== item.id)).slice(0, WRONG_OPTIONS);

  if (direction === 'dial->hd') {
    return {
      prompt: item.ausdruck,
      sub: `${item.dialektFlag} ${item.dialektName}`,
      correct: item.hochdeutsch,
      options: shuffle([item.hochdeutsch, ...wrong.map((w) => w.hochdeutsch)]),
      item,
    };
  }
  if (direction === 'hd->dial') {
    return {
      prompt: item.hochdeutsch,
      sub: 'Hochdeutsch',
      correct: item.ausdruck,
      options: shuffle([item.ausdruck, ...wrong.map((w) => w.ausdruck)]),
      item,
    };
  }
  const otherNames = shuffle(DIALEKTE.filter((d) => d.id !== item.dialektId))
    .slice(0, WRONG_OPTIONS)
    .map((d) => d.name);
  return {
    prompt: item.ausdruck,
    sub: '↦ ' + item.hochdeutsch,
    correct: item.dialektName,
    options: shuffle([item.dialektName, ...otherNames]),
    item,
  };
}
