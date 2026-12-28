// Ce qui blesse sans ennemi au bout : encensoirs et onde de cloche.
import { hurtAlma } from './damage.ts';
import type { GameEvent } from './events.ts';
import { dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

export const updateHazards = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const z of s.zones) {
    z.time++;
    if (z.time >= z.delay && dist(s.alma.x, s.alma.y, z.x, z.y) <= z.r + t.alma.radius) hurtAlma(s, t, ev);
  }
  s.zones = s.zones.filter((z) => z.time < z.delay);
  for (const g of s.rings) {
    g.r += t.boss.ring.speed;
    const edge = Math.abs(dist(s.alma.x, s.alma.y, g.x, g.y) - g.r);
    if (edge <= t.boss.ring.half + t.alma.radius) hurtAlma(s, t, ev);
  }
  s.rings = s.rings.filter((g) => g.r <= t.boss.ring.max);
};
