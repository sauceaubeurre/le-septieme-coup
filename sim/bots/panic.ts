// Au hasard : une direction toutes les 20 pas, des ruées, des tirs et des rappels sans raison.
import { dist, NO_INPUT, TAU } from '../../src/core/index.ts';
import type { Enemy, GameState, Input } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';

export const flail = (s: GameState, m: Memory, live: Enemy[]): Input => {
  const r = m.rng;
  if (s.clock % 20 === 0) {
    const angle = r.next() * TAU;
    m.wander = [Math.cos(angle), Math.sin(angle)];
  }
  const a = s.alma;
  const away = (e: Enemy): number => dist(a.x, a.y, e.x, e.y);
  const near = live.slice().sort((p, q) => away(p) - away(q))[0];
  const dash = r.next() < 0.015;
  const fire = r.next() < 0.15;
  const aim = r.next() < 0.5 && near ? Math.atan2(near.y - a.y, near.x - a.x) + r.gauss() * 0.3 : r.next() * TAU;
  const chambers = s.balls.filter((b) => b.state === 'chamber').length;
  const recall = r.next() < 0.02 || (chambers === 0 && r.next() < 0.05);
  const shovel = r.next() < 0.015;
  return { ...NO_INPUT, moveX: m.wander[0], moveY: m.wander[1], aim, fire, dash, recall, shovel };
};
