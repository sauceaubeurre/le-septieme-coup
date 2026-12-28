// Le Sonneur : il se tient à distance, et toutes les six secondes sa cloche relève trois pénitents.
import type { GameEvent } from '../events.ts';
import { dist, TAU } from '../math.ts';
import { away, room } from '../room.ts';
import { spawnEnemy } from '../spawn.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState, Point } from '../types.ts';
import { announce, attackCycle } from './cycle.ts';

/** Les morts les plus récents se relèvent d'abord ; s'il en manque, d'autres sortent autour de lui. */
export const raise = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const count = Math.min(t.ringer.raises, Math.max(0, room(s, t)));
  const spots: Point[] = [];
  for (let i = s.graves.length - 1; i >= 0 && spots.length < count; i--) {
    const g = s.graves[i]!;
    if (dist(g.x, g.y, s.alma.x, s.alma.y) < t.waves.clear) continue;
    spots.push(g);
    s.graves.splice(i, 1);
  }
  for (let k = spots.length; k < count; k++) {
    const angle = e.facing + Math.PI / 2 + (k * TAU) / t.ringer.raises;
    spots.push(away(s, t, e.x + Math.cos(angle) * t.ringer.ring, e.y + Math.sin(angle) * t.ringer.ring));
  }
  for (const p of spots) spawnEnemy(s, t, 'penitent', p.x, p.y, ev, true);
};

const keepAway = (s: GameState, e: Enemy, t: Tuning): void => {
  const d = dist(e.x, e.y, s.alma.x, s.alma.y) || 1;
  const way = d < t.ringer.near ? -1 : d > t.ringer.far ? 1 : 0;
  e.x += way * ((s.alma.x - e.x) / d) * t.minions.ringer.speed;
  e.y += way * ((s.alma.y - e.y) / d) * t.minions.ringer.speed;
  e.facing = Math.atan2(s.alma.y - e.y, s.alma.x - e.x);
};

export const updateRinger = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const spec = t.minions.ringer;
  e.time++;
  if (e.cooldown > 0) e.cooldown--;
  if (e.phase !== 'walk') {
    attackCycle(e, spec, ev, { strike: () => raise(s, e, t, ev), rest: () => spec.rest });
    return;
  }
  keepAway(s, e, t);
  if (e.cooldown > 0 || room(s, t) <= 0) return;
  e.cooldown = t.ringer.every;
  announce(e, 'toll', spec.tele, ev);
};
