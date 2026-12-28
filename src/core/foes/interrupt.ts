// Une balle qui traverse ou un coup de pelle coupe le geste. Le Prélat, lui, ne s'interrompt jamais.
import type { Tuning } from '../tuning.ts';
import type { Enemy } from '../types.ts';

/** Annoncé, le coup est annulé ; déjà parti, l'ennemi récupère. Une récupération continue. */
export const interrupt = (e: Enemy, t: Tuning): void => {
  if (e.kind === 'prelate') return;
  if (e.phase === 'act') {
    Object.assign(e, { phase: 'rec', time: 0, duration: t.minions[e.kind].recover });
    return;
  }
  if (e.phase !== 'tele') return;
  Object.assign(e, { phase: 'walk', time: 0, rest: 30 });
  // La cloche coupée et la braise retenue reviennent plus tard.
  if (e.kind === 'ringer') e.cooldown = t.ringer.retry;
  if (e.kind === 'thurifer') e.cooldown = t.thurifer.retry;
};
