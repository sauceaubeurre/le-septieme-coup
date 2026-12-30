// Ce qu'une balle qui rentre fait à un ennemi. Le moteur et l'aperçu passent tous les deux par ici.
import type { Heat, Side } from './events.ts';
import type { Segment } from './flight.ts';
import { angleDiff, dist } from './math.ts';
import { axisY, reachOf, swept } from './silhouette.ts';
import type { Tuning } from './tuning.ts';
import type { Ball, Enemy, Point } from './types.ts';

export interface HitInfo { side: Side; heat: Heat; damage: number; notch: boolean }

export const sideOf = (e: Enemy, x: number, y: number, t: Tuning): Side => {
  if (!e.shielded || e.open > 0) return 'flank';
  const a = Math.abs(angleDiff(Math.atan2(y - axisY(e, y), x - e.x), e.facing));
  return a <= t.shield.frontHalf ? 'front' : a >= t.shield.backFrom ? 'back' : 'flank';
};

export const damageOf = (heat: Heat, side: Side, open: boolean, t: Tuning): number => {
  const warm = heat === 'cold' ? t.heat.cold : heat === 'white' ? t.heat.white : 1;
  const face = side === 'front' ? t.shield.front : side === 'back' ? t.shield.back : 1;
  return Math.max(1, Math.round(t.B * warm * face * (open ? t.seven.openFactor : 1) * t.boost));
};

export const testReturn = (b: Ball, e: Enemy, seg: Segment, alma: Point, t: Tuning): HitInfo | null => {
  let side: Side;
  if (b.host === e.id) {
    // Plantée dans son bouclier : elle ne le blesse qu'en le quittant, et si Alma est passée derrière lui.
    if (reachOf(e, seg.fromX, seg.fromY) > e.radius + t.ball.backReach) return null;
    if (Math.abs(angleDiff(Math.atan2(alma.y - e.y, alma.x - e.x), e.facing)) <= t.shield.hostBehind) return null;
    side = 'flank';
  } else {
    if (!swept(e, seg.fromX, seg.fromY, seg.toX, seg.toY, e.radius + t.ball.backReach)) return null;
    side = sideOf(e, seg.fromX, seg.fromY, t);
  }
  const heat: Heat = !b.red ? 'cold'
    : dist(e.x, e.y, alma.x, alma.y) - e.radius <= t.heat.whiteRadius ? 'white' : 'red';
  return { side, heat, damage: damageOf(heat, side, e.open > 0, t), notch: heat !== 'cold' && side !== 'front' };
};
