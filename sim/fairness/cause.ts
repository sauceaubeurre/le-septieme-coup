// Qui a porté le coup reçu, et à quel pas ce coup s'est annoncé.
import { dist, threatens } from '../../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../../src/core/index.ts';

export interface Cause { label: string; announced: number }

export const createAnnals = (t: Tuning) => {
  const latest = new Map<number, number>();
  let censer = 0;
  let wave = 0;
  // L'annonce de chaque onde encore en vol, la plus ancienne d'abord, comme `state.rings`.
  const flying: number[] = [];
  return {
    note(events: readonly GameEvent[], step: number): void {
      for (const e of events) {
        // Le Prélat peut annoncer l'onde suivante avant que la précédente ait fini de voyager.
        if (e.type === 'strike' && e.attack === 'wave') flying.push(wave);
        if (e.type !== 'telegraph') continue;
        latest.set(e.enemy, step);
        if (e.attack === 'censer') censer = step;
        if (e.attack === 'wave') wave = step;
      }
    },
    /** Oublie les ondes éteintes : à appeler une fois le coup du pas jugé. */
    settle(rings: number): void {
      while (flying.length > rings) flying.shift();
    },
    /** Parmi les coups qui couvraient Alma à ce pas, celui annoncé le plus tard. */
    find(before: GameState, after: GameState): Cause | null {
      const a = after.alma;
      const found: Cause[] = [];
      for (const e of after.enemies) {
        if (before.enemies.find((x) => x.id === e.id)?.phase !== 'act') continue;
        // Marge : les corps se repoussent après le coup, dans le même pas.
        const d = dist(e.x, e.y, a.x, a.y);
        const hit = e.attack === 'rush' ? d < t.rush.hit + 6
          : e.attack === 'charge' ? d < t.boss.charge.hit + 6
            : threatens({ ...e, phase: 'act' }, a.x, a.y, 6, t);
        if (hit) found.push({ label: `${e.kind} ${e.attack}`, announced: latest.get(e.id) ?? 0 });
      }
      for (const z of before.zones) {
        if (z.time + 1 >= z.delay && dist(a.x, a.y, z.x, z.y) <= z.r + t.alma.radius) {
          found.push({ label: 'prelate censer', announced: censer });
        }
      }
      const rings = before.rings.map((g) => ({ ...g, r: g.r + t.boss.ring.speed }));
      if (flying.length > rings.length && after.rings.length) rings.push(after.rings[after.rings.length - 1]!);
      rings.forEach((g, i) => {
        if (Math.abs(dist(a.x, a.y, g.x, g.y) - g.r) <= t.boss.ring.half + t.alma.radius) {
          found.push({ label: 'prelate wave', announced: flying[i] ?? wave });
        }
      });
      return found.sort((p, q) => q.announced - p.announced)[0] ?? null;
    },
  };
};
