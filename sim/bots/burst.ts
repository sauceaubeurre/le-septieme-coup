// Le balayage couronné : en plus de l'arc (voir dodge.ts), des braises visent l'endroit où l'on est au coup.
// Le robot sort de l'arc en travers, et ne s'arrête pas avant de les avoir vues partir.
import { dist } from '../../src/core/index.ts';
import type { GameState, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

/** La direction à tenir : en travers, et en s'écartant tant qu'on est près. Null s'il n'y a pas de couronne. */
export const sidestep = (s: GameState, t: Tuning, p: Profile, m: Memory): [number, number] | null => {
  const boss = p.sidestep ? s.enemies.find((e) => e.kind === 'prelate' && e.hp > 0) : undefined;
  if (!boss) return null;
  const told = boss.attack === 'burst' && !m.missed.has(boss.id)
    && ((boss.phase === 'tele' && boss.time >= p.reaction) || boss.phase === 'act');
  if (!told && s.clock - m.burstAt >= p.reaction + 8) return null;
  const a = s.alma;
  const d = dist(boss.x, boss.y, a.x, a.y) || 1;
  const [ox, oy] = [(a.x - boss.x) / d, (a.y - boss.y) / d];
  const out = d < 170 ? 0.8 : 0.2;
  for (const side of [m.orbit, -m.orbit]) {
    const [vx, vy] = [-oy * side + ox * out, ox * side + oy * out];
    const length = Math.hypot(vx, vy);
    const x = a.x + (vx / length) * 80;
    const y = a.y + (vy / length) * 80;
    if (x > 20 && x < t.arena.width - 20 && y > 20 && y < t.arena.height - 20) return [vx / length, vy / length];
  }
  return [ox, oy];
};
