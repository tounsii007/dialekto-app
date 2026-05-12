import type { Dialekt, AusdruckMitDialekt } from '../types';

import hessisch from './hessisch';
import berlinisch from './berlinisch';
import bayerisch from './bayerisch';
import saechsisch from './saechsisch';
import schwaebisch from './schwaebisch';
import koelsch from './koelsch';
import plattdeutsch from './plattdeutsch';
import schwizerduetsch from './schwizerduetsch';
import wienerisch from './wienerisch';
import fraenkisch from './fraenkisch';
import pfaelzisch from './pfaelzisch';
import ruhrgebiet from './ruhrgebiet';

export const DIALEKTE: Dialekt[] = [
  hessisch,
  berlinisch,
  bayerisch,
  saechsisch,
  schwaebisch,
  koelsch,
  plattdeutsch,
  schwizerduetsch,
  wienerisch,
  fraenkisch,
  pfaelzisch,
  ruhrgebiet
];

export const DIALEKT_INDEX: Record<string, Dialekt> = Object.fromEntries(
  DIALEKTE.map((d) => [d.id, d])
);

export const ALLE_AUSDRUECKE: AusdruckMitDialekt[] = DIALEKTE.flatMap((d) =>
  d.ausdruecke.map((a) => ({
    ...a,
    dialektId: d.id,
    dialektName: d.name,
    dialektFlag: d.flag,
    dialektFarbe: d.farbe,
    dialektGradient: d.gradient
  }))
);

export function getDialekt(id?: string) {
  if (!id) return null;
  return DIALEKT_INDEX[id] ?? null;
}

export function getAusdruck(dialektId: string, ausdruckId: string) {
  const d = getDialekt(dialektId);
  if (!d) return null;
  return d.ausdruecke.find((a) => a.id === ausdruckId) ?? null;
}
