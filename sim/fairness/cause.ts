// Qui a porté le coup reçu, et à quel pas ce coup s'est annoncé.
import { dist, threatens } from '../../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../../src/core/index.ts';
import { createEmberBook } from './ember-cause.ts';

export interface Cause { label: string; announced: number }

export const createAnnals = (t: Tuning) => {
  const latest = new Map<number, number>();
  const earlier = new Map<number, number>();
  const embers = createEmberBook(t);
  let censer = 0;
  let wave = 0;
  // L'annonce de chaque onde encore en vol, la plus ancienne d'abord, comme `state.rings`.
  const flying: number[] = [];
  // Une charge enchaînée se réannonce au pas même de son dernier coup : c'est l'annonce d'avant qui compte.
  const announcedOf = (enemy: number, step: number): number => {
    const at = latest.get(enemy) ?? 0;
    return at === step ? earlier.get(enemy) ?? 0 : at;
  };
  return {
    note(before: GameState, after: GameState, events: readonly GameEvent[]): void {
      for (const e of events) {
        // Le Prélat peut annoncer l'onde suivante avant que la précédente ait fini de voyager.
        if (e.type === 'strike' && e.attack === 'wave') flying.push(wave);
        if (e.type !== 'telegraph') continue;
        earlier.set(e.enemy, latest.get(e.enemy) ?? 0);
        latest.set(e.enemy, after.step);
        if (e.attack === 'censer') censer = after.step;
        if (e.attack === 'wave') wave = after.step;
      }
      embers.note(before, after, events, (enemy) => announcedOf(enemy, after.step));
    },
    /** Oublie les ondes éteintes : à appeler une fois le coup du pas jugé. */
    settle(rings: number): void {
      while (flying.length > rings) flying.shift();
    },
    /** Parmi les coups qui couvraient Alma à ce pas, celui annoncé le plus tard. */
    find(before: GameState, after: GameState, events: readonly GameEvent[]): Cause | null {
      const a = after.alma;
      const found: Cause[] = embers.find(before, after, events);
      for (const e of after.enemies) {
        // L'attaque d'avant le pas : une charge qui finit annonce la suivante, ou la gerbe, au même pas.
        const prior = before.enemies.find((x) => x.id === e.id);
        if (prior?.phase !== 'act') continue;
        const { attack } = prior;
        // Marge : les corps se repoussent après le coup, dans le même pas.
        const d = dist(e.x, e.y, a.x, a.y);
        const hit = attack === 'rush' ? d < t.rush.hit + 6
          : attack === 'charge' ? d < t.boss.charge.hit + 6
            : threatens({ ...e, attack, phase: 'act' }, a.x, a.y, 6, t);
        if (hit) found.push({ label: `${e.kind} ${attack}`, announced: announcedOf(e.id, after.step) });
      }
      for (const z of before.zones) {
        if (z.hold === 0 && z.time + 1 >= z.delay && dist(a.x, a.y, z.x, z.y) <= z.r + t.alma.radius) {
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
