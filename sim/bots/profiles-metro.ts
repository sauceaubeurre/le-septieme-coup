// Les cadences fixées dans le DEVLOG avant les essais : (pas dans le dos, cycle), à trois décalages.
import { AVERAGE, NOVICE, of, SKILLS } from './profile.ts';
import type { Profile } from './profile.ts';

export const CADENCES: readonly (readonly [number, number])[] =
  [[30, 90], [30, 150], [20, 80], [40, 100], [30, 75], [45, 150], [20, 120], [60, 180]];
export const OFFSETS = [0, 30, 60] as const;

/** Deux lectures de « dehors » : un point fixe sur le flanc, ou le retour au jeu normal. */
export const METRONOMES: readonly Profile[] = [false, true].flatMap((play) => CADENCES.flatMap(([back, cycle]) => OFFSETS.flatMap((offset) => {
  const [key, out] = play ? ['play', 'puis jeu normal'] : ['metro', 'puis flanc'];
  const metro = { back, cycle, offset, play };
  return [
    of(`${key}-${back}-${cycle}-${offset}-novice`, `dos ${back}/${cycle} +${offset} ${out}, débutant`, { ...NOVICE, mode: 'place', ...SKILLS, metro }),
    of(`${key}-${back}-${cycle}-${offset}-average`, `dos ${back}/${cycle} +${offset} ${out}, correct`, { ...AVERAGE, metro }),
  ];
})));
