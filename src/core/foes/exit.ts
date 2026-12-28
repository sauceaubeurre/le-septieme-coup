// La plus courte marche pour sortir d'un cercle sans traverser un mur : tout droit, ou en longeant le bord.
import { dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';

export const exitDistance = (x: number, y: number, cx: number, cy: number, r: number, t: Tuning): number => {
  const d = dist(cx, cy, x, y);
  if (d >= r) return 0;
  const lo = t.alma.margin;
  const right = t.arena.width - lo;
  const bottom = t.arena.height - lo;
  const inside = (px: number, py: number): boolean => px >= lo && px <= right && py >= lo && py <= bottom;
  // Tout droit, à l'opposé du centre.
  const ux = d > 0 ? (x - cx) / d : 1;
  const uy = d > 0 ? (y - cy) / d : 0;
  if (inside(cx + ux * r, cy + uy * r)) return r - d;
  // Sinon, le point le plus proche est là où le cercle coupe un bord.
  const exits: number[] = [];
  for (const side of [-1, 1]) {
    for (const wx of [lo, right]) {
      const wy = cy + side * Math.sqrt(r * r - (wx - cx) ** 2);
      if (inside(wx, wy)) exits.push(dist(x, y, wx, wy));
    }
    for (const wy of [lo, bottom]) {
      const wx = cx + side * Math.sqrt(r * r - (wy - cy) ** 2);
      if (inside(wx, wy)) exits.push(dist(x, y, wx, wy));
    }
  }
  // Un bord hors d'atteinte donne une racine non définie : `inside` la refuse.
  return exits.length ? Math.min(...exits) : r - d;
};
