// Les cadences fixées dans le DEVLOG avant les essais : (pas dans le dos, cycle), à trois décalages.
import { AVERAGE, NOVICE, of, SKILLS } from './profile.ts';
import type { Profile } from './profile.ts';

export const CADENCES: readonly (readonly [number, number])[] =
  [[30, 90], [30, 150], [20, 80], [40, 100], [30, 75], [45, 150], [20, 120], [60, 180]];
export const OFFSETS = [0, 30, 60] as const;

export const METRONOMES: readonly Profile[] = CADENCES.flatMap(([back, cycle]) => OFFSETS.flatMap((offset) => [
  of(`metro-${back}-${cycle}-${offset}-novice`, `dos ${back}/${cycle} +${offset}, débutant`,
    { ...NOVICE, mode: 'place', ...SKILLS, metro: { back, cycle, offset } }),
  of(`metro-${back}-${cycle}-${offset}-average`, `dos ${back}/${cycle} +${offset}, correct`,
    { ...AVERAGE, metro: { back, cycle, offset } }),
]));
