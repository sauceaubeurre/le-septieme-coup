// La visée qui longe un corps : toute la silhouette, des pieds au sommet, reste du même côté du tir.
import { angleDiff } from '../../src/core/index.ts';
import type { Enemy, Point } from '../../src/core/index.ts';

export const beside = (from: Point, e: Enemy, side: number): number => {
  const centre = Math.atan2(e.y - from.y, e.x - from.x);
  let best = centre;
  for (const y of [e.y, e.y - e.rise]) {
    const d = Math.hypot(e.x - from.x, y - from.y);
    const half = Math.asin(Math.min(0.95, (e.radius + 26) / Math.max(d, e.radius + 27)));
    const edge = Math.atan2(y - from.y, e.x - from.x) + side * half;
    if (side * angleDiff(edge, best) > 0) best = edge;
  }
  return best;
};
