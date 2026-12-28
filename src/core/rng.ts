// Aléa à graine contenu dans l'état (mulberry32). Seule source de hasard du moteur.
import type { GameState } from './types.ts';

export const rand = (s: GameState): number => {
  s.rng = (s.rng + 0x6d2b79f5) >>> 0;
  let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
