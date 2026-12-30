// Les quatorze façons de jouer de la ROADMAP, et l'annuaire de tous les robots.
import { AVERAGE, EXPERT, NOVICE, of, SKILLS } from './profile.ts';
import type { Profile } from './profile.ts';
import { EXPLOITS } from './profiles-abri.ts';
import { METRONOMES } from './profiles-metro.ts';
import { BLIND, STALLERS } from './profiles-stall.ts';
import { LAZY, TRICKS, WITNESSES } from './profiles-m2.ts';

export type { Movement, Profile } from './profile.ts';
export { EXPLOITS } from './profiles-abri.ts';
export { METRONOMES } from './profiles-metro.ts';
export { BLIND, STALLERS } from './profiles-stall.ts';
export { LAZY, TRICKS, WITNESSES } from './profiles-m2.ts';

export const PROFILES: readonly Profile[] = [
  of('idle', 'immobile', { reaction: Infinity, aimError: 0, miss: 0, mode: 'none', embers: false }),
  of('panic', 'au hasard', { panic: true, reaction: Infinity, mode: 'none', embers: false }),
  of('novice', 'débutant', { ...NOVICE, mode: 'place', ...SKILLS }),
  of('average', 'correct', AVERAGE),
  of('expert', 'expert', EXPERT),
  of('standStill', 'sur place', { mode: 'still' }),
  of('backpedal', 'à reculons', { mode: 'kite' }),
  of('singleShot', 'balle par balle', { single: true }),
  of('halfSalvo', 'demi-salve', { mode: 'place', need: 2, total: 3, grouped: true, magazine: 3 }),
  of('spinBurst', 'rafale en tournant', { spam: true }),
  of('shieldBurst', 'rafale au bouclier', { mode: 'place', distance: 90, need: 1, total: 1, spam: true, through: true }),
  of('circle', 'ronde'),
  // Ces deux-là jouent comme « correct », à un choix près : ils ont donc ses compétences.
  of('distant', 'loin', { ...AVERAGE, distance: 260 }),
  of('through', 'traverse le bouclier', { ...AVERAGE, distance: 95, need: 5, through: true }),
];

export const profile = (id: string): Profile => {
  const all = [...PROFILES, ...EXPLOITS, ...LAZY, ...TRICKS, ...WITNESSES, ...METRONOMES, ...STALLERS, ...BLIND];
  const found = all.find((p) => p.id === id);
  if (!found) throw new Error(`Robot inconnu : ${id}`);
  return found;
};
