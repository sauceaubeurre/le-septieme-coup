// Le balayage couronné du dernier tiers (GDD § 9) : une couronne de flammes s'allume derrière l'armure, et huit
// pointes au bord de l'arc disent par où partiront les braises. Les directions viennent du moteur : la première
// droit sur Alma. Rien ne se pose sur le torse. L'arc lui-même : danger-shapes.ts.
import { burstAngles as directions } from '../../core/index.ts';
import type { Point, Tuning } from '../../core/index.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { screenAngle } from '../world/pose.ts';
import { drop } from './embers.ts';

/** Au-dessus de tout, mais loin des corps : près du bord de l'arc, la pointe qui grossit, deux tirets au-delà.
 * Rien sur Alma : la marque qui la couvrirait passe derrière elle, le tiret qui la toucherait n'est pas tracé. */
export const volleyMarks = (p: Painter, at: Point, alma: Point, boss: Tuning['boss'], progress: number, time: number,
  thick: number): void => {
  const k = Math.min(1.4, thick);
  const [ax, ay] = toView(alma.x, alma.y);
  const onAlma = ([x, y]: readonly [number, number]): boolean => Math.abs(x - ax) <= 34 && y >= ay - 74 && y <= ay + 20;
  directions(at, alma, boss.burst).forEach((a, i) => {
    const on = (d: number): [number, number] => toView(at.x + Math.cos(a) * d, at.y + Math.sin(a) * d);
    let ring = boss.sweepRange - 24;
    while (ring < boss.sweepRange + 56 && onAlma(on(ring))) ring += 8;
    for (let n = 1; n <= 2; n++) {
      if (n / 3 > progress) break;
      if (onAlma(on(ring + 14 + n * 17))) continue;
      const [x0, y0] = on(ring + 10 + n * 17);
      const [x1, y1] = on(ring + 19 + n * 17);
      p.capsule(x0, y0, x1, y1, 3.4 * k, TONE.black, 0.85);
      p.capsule(x0, y0, x1, y1, 1.7 * k, TONE.danger);
    }
    const [x, y] = on(ring);
    const r = (4 + 5.5 * progress) * (1 + Math.sin(time * 26 + i) * 0.07) * k;
    const dir = screenAngle(a);
    drop(p, x, y, dir, r + 3.4, TONE.black);
    drop(p, x, y, dir, r, TONE.danger);
  });
};

/** Derrière l'armure : un pétale de flamme par braise à venir, dont seules les pointes débordent. */
export const flare = (p: Painter, x: number, y: number, from: Point, alma: Point, count: number, progress: number,
  time: number): void => {
  directions(from, alma, count).forEach((a, i) => {
    const turn = screenAngle(a);
    const off = 30 + 14 * progress + Math.sin(time * 33 + i * 2) * 1.5;
    const size = 0.72 + 0.4 * progress;
    const [px, py] = [x + Math.cos(turn) * off, y + Math.sin(turn) * off];
    p.sprite('petal', px, py, { rot: turn, sx: size * 1.24, sy: size * 1.24, tint: TONE.black });
    p.sprite('petal', px, py, { rot: turn, sx: size, sy: size, tint: TONE.danger });
  });
};
