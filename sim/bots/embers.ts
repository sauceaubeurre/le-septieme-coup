// Les braises telles qu'un joueur les perçoit : en vol, après son temps de réaction.
// Celles qui lui échappent ne se voient que de tout près.
import { clamp, dist, segDist } from '../../src/core/index.ts';
import type { Ember, GameState, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

/** Une braise non vue est remarquée à cette distance : 0,3 s avant le contact. */
const LATE = 60;
/** Horizon de la menace, en pas. */
const HORIZON = 60;

export const seenEmbers = (s: GameState, p: Profile, m: Memory): Ember[] => {
  if (!p.embers) return [];
  for (const b of s.embers) {
    if (b.returned || m.embersSeen.has(b.id)) continue;
    m.embersSeen.add(b.id);
    if (m.rng.next() < p.miss) m.embersBlind.add(b.id);
  }
  const a = s.alma;
  return s.embers.filter((b) => !b.returned && b.time >= Math.min(p.reaction, 1e6)
    && (!m.embersBlind.has(b.id) || dist(a.x, a.y, b.x, b.y) < LATE));
};

export interface Threat { steps: number; covers: (x: number, y: number, margin: number) => boolean }

/** Les braises qui vont passer sur Alma : leur couloir sur les pas qui viennent. */
export const emberThreats = (s: GameState, t: Tuning, p: Profile, m: Memory): Threat[] =>
  seenEmbers(s, p, m).flatMap((b) => {
    const a = s.alma;
    const reach = t.thurifer.radius + t.alma.radius;
    const tau = clamp(((a.x - b.x) * b.vx + (a.y - b.y) * b.vy) / (b.vx * b.vx + b.vy * b.vy || 1), 0, HORIZON);
    const steps = Math.max(0, Math.round(tau - 8));
    if (steps > 40 || dist(b.x + b.vx * tau, b.y + b.vy * tau, a.x, a.y) > reach + 8) return [];
    const [ex, ey] = [b.x + b.vx * 48, b.y + b.vy * 48];
    return [{ steps, covers: (x: number, y: number, k: number) => segDist(x, y, b.x, b.y, ex, ey) <= reach + k }];
  });
