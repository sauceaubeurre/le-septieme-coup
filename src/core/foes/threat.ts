// La forme d'un coup annoncé ou en cours. Le moteur blesse avec, les robots l'évitent avec.
import { angleDiff, dist, segDist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy } from '../types.ts';

export const threatens = (e: Enemy, x: number, y: number, margin: number, t: Tuning): boolean => {
  if (e.phase !== 'tele' && e.phase !== 'act') return false;
  const d = dist(e.x, e.y, x, y);
  const off = Math.abs(angleDiff(Math.atan2(y - e.y, x - e.x), e.facing));
  const r = t.alma.radius + margin;
  if (e.attack === 'thrust') {
    const spec = t.minions[e.kind === 'shield' ? 'shield' : 'penitent'];
    return d <= spec.reach + r && off <= spec.halfArc + margin / 60;
  }
  if (e.attack === 'sweep') return d <= t.boss.sweepRange + r && off <= t.boss.sweepHalf + margin / 100;
  if (e.attack === 'spin') return d <= t.boss.spinRange + r && d >= t.boss.spinInner - margin;
  if (e.attack === 'charge') return segDist(x, y, e.x, e.y, e.x + Math.cos(e.facing) * t.boss.charge.max,
    e.y + Math.sin(e.facing) * t.boss.charge.max) <= t.boss.charge.hit + margin;
  if (e.attack === 'rush') return segDist(x, y, e.x, e.y, e.x + Math.cos(e.facing) * t.minions.duelist.reach,
    e.y + Math.sin(e.facing) * t.minions.duelist.reach) <= t.rush.hit + margin;
  return false;
};
