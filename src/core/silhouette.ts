// La silhouette qu'une balle peut toucher : le cercle au sol, étiré vers le fond (le haut de l'écran) jusqu'au
// sommet du dessin. Même largeur qu'au sol : la précision latérale ne change pas. `rise` est l'étirement, en px au
// sol (une hauteur à l'écran de h px vaut h / 0,75 au sol, voir render/projection.ts).
import { clamp, segDist } from './math.ts';

export interface Body { x: number; y: number; rise: number }

/** La hauteur de l'axe du corps la plus proche d'un point à la hauteur `y`. */
export const axisY = (e: Body, y: number): number => clamp(y, e.y - e.rise, e.y);

/** Distance d'un point à l'axe du corps. */
export const reachOf = (e: Body, x: number, y: number): number => Math.hypot(x - e.x, y - axisY(e, y));

/**
 * Vrai si le segment AB passe à `limit` px au plus de l'axe du corps. La boîte englobante écarte d'abord les
 * corps lointains : c'est la question la plus posée du moteur.
 */
export const swept = (e: Body, ax: number, ay: number, bx: number, by: number, limit: number): boolean =>
  Math.min(ax, bx) <= e.x + limit && Math.max(ax, bx) >= e.x - limit
  && Math.min(ay, by) <= e.y + limit && Math.max(ay, by) >= e.y - e.rise - limit
  && sweptReach(e, ax, ay, bx, by) <= limit;

/** Distance du segment AB à l'axe du corps. */
export const sweptReach = (e: Body, ax: number, ay: number, bx: number, by: number): number => {
  if ((ax - e.x) * (bx - e.x) <= 0 && ax !== bx) {
    const y = ay + ((by - ay) * (e.x - ax)) / (bx - ax);
    if (y >= e.y - e.rise && y <= e.y) return 0;
  }
  return Math.min(reachOf(e, ax, ay), reachOf(e, bx, by), segDist(e.x, e.y, ax, ay, bx, by),
    segDist(e.x, e.y - e.rise, ax, ay, bx, by));
};
