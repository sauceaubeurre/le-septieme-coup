// Ce qu'un robot retient d'un pas à l'autre. Il ne lit que l'état et le journal, comme un joueur.
import { NO_INPUT } from '../../src/core/index.ts';
import type { GameEvent, Input } from '../../src/core/index.ts';
import type { Profile } from './profiles.ts';
import type { Random } from './random.ts';

export interface Memory {
  rng: Random;
  /** Sens de la ronde, côté du bouclier visé. */
  orbit: number; side: number; lastShot: number;
  /** Ennemis dont l'attaque en cours a échappé au robot. */
  missed: Set<number>; censerMissed: boolean;
  /** Braises déjà jugées, et celles qu'il n'a pas vues venir. */
  embersSeen: Set<number>; embersBlind: Set<number>;
  /** Depuis quel pas chaque ennemi est à portée de pelle. */
  inReach: Map<number, number>;
  /** Pas du dernier crachat de la corolle, et les nuages qu'il n'a pas vus tomber. */
  burstAt: number; cloudBlind: Set<string>;
  wander: [number, number];
  last: Input;
}

export const createMemory = (rng: Random): Memory => ({
  rng, orbit: rng.next() < 0.5 ? 1 : -1, side: 1, lastShot: 0,
  missed: new Set(), censerMissed: false, embersSeen: new Set(), embersBlind: new Set(), inReach: new Map(),
  burstAt: -1e9, cloudBlind: new Set(), wander: [0, 0], last: NO_INPUT,
});

export const observe = (m: Memory, p: Profile, events: readonly GameEvent[], clock: number): void => {
  for (const e of events) {
    if (e.type === 'shot') {
      m.lastShot = clock;
      if (!p.grouped) m.side = -m.side;
    } else if (e.type === 'recall') {
      if (p.grouped) m.side = -m.side;
    } else if (e.type === 'telegraph') {
      const miss = m.rng.next() < p.miss;
      if (miss) m.missed.add(e.enemy);
      else m.missed.delete(e.enemy);
      if (e.attack === 'censer') m.censerMissed = miss;
    } else if (e.type === 'strike' && e.attack === 'burst' && !m.missed.has(e.enemy)) {
      m.burstAt = clock;
    } else if (e.type === 'cloud') {
      if (m.rng.next() < p.miss) m.cloudBlind.add(`${e.x} ${e.y}`);
    }
  }
};
