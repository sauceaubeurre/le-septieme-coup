// Où en est l'annonce d'un coup, de 0 à 1, telle qu'on la montre. Le moteur peut la rallonger en route
// (`sweepWindup`, `spinWindup`, `giveGrace` : la ruée était déjà partie) : le remplissage repart alors d'où il en est,
// il ne recule jamais.
import type { Attack, Enemy } from '../../core/index.ts';

export interface Tele {
  attack: Attack; duration: number; at: number; shown: number;
  /** Depuis quel instant et quelle part on remplit : (0, 0) tant que l'annonce n'est pas rallongée. */
  since: number; from: number;
}

export const telegraph = (prev: Tele | undefined, e: Enemy, alpha: number): Tele | undefined => {
  if (e.phase !== 'tele') return undefined;
  const now = e.time + alpha;
  // Un temps qui revient en arrière : c'est une annonce neuve (charges enchaînées).
  const same = prev && prev.attack === e.attack && now >= prev.at - 1 ? prev : undefined;
  let since = same?.since ?? 0;
  let from = same?.from ?? 0;
  if (same && same.duration !== e.duration) {
    since = same.at;
    from = same.shown;
  }
  const fill = from + ((1 - from) * (now - since)) / Math.max(1, e.duration - since);
  return { attack: e.attack, duration: e.duration, at: now, since, from,
    shown: Math.min(1, Math.max(0, same?.shown ?? 0, fill)) };
};
