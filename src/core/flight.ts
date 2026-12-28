// Le trajet de retour d'une balle pendant un pas : ligne droite vers Alma, sans obstacle.
import type { Tuning } from './tuning.ts';
import type { Point } from './types.ts';

export interface Segment { fromX: number; fromY: number; toX: number; toY: number; arrived: boolean }

export const returnStep = (from: Point, target: Point, t: Tuning): Segment => {
  const dx = target.x - from.x;
  const dy = target.y - from.y;
  const d = Math.hypot(dx, dy);
  const k = d > 0 ? Math.min(d, t.ball.speed) / d : 0;
  return { fromX: from.x, fromY: from.y, toX: from.x + dx * k, toY: from.y + dy * k, arrived: d <= t.ball.speed + 2 };
};
