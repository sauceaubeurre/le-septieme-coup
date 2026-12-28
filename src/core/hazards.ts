// Ce qui blesse sans ennemi au bout : encensoirs et onde de cloche.
import { blow } from './blow.ts';
import type { GameEvent } from './events.ts';
import { dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

export const updateHazards = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const z of s.zones) {
    if (z.hold > 0) {
      z.hold--;
      continue;
    }
    z.time++;
    if (z.time >= z.delay) blow(s, t, ev, (x, y) => dist(x, y, z.x, z.y) <= z.r + t.alma.radius);
  }
  s.zones = s.zones.filter((z) => z.time < z.delay);
  const half = t.boss.ring.half + t.alma.radius;
  for (const g of s.rings) {
    g.r += t.boss.ring.speed;
    blow(s, t, ev, (x, y) => Math.abs(dist(x, y, g.x, g.y) - g.r) <= half);
  }
  s.rings = s.rings.filter((g) => g.r <= t.boss.ring.max);
  // Les nuages d'encens ne blessent pas : ils vieillissent ici.
  for (const c of s.clouds) c.time++;
  s.clouds = s.clouds.filter((c) => c.time < c.delay + c.life);
};
