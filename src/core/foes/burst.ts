// La gerbe de la phase 3 : une braise droit sur Alma, les autres en rond. Le rendu l'annonce avec la même fonction.
import type { Point } from '../types.ts';

export const burstAngles = (from: Point, alma: Point, count: number): number[] => {
  const first = Math.atan2(alma.y - from.y, alma.x - from.x);
  return Array.from({ length: count }, (_, i) => first + (i / count) * Math.PI * 2);
};
