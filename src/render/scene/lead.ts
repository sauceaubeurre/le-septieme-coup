// Le plomb : froid (anneau terne), rouge (losange qui bat), blanc (étoile qui tourne).
import type { Heat } from '../../core/index.ts';
import { dist } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { almaAt, ballAt } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { cased, star } from './marks.ts';

export const nugget = (p: Painter, x: number, y: number, heat: Heat, time: number, id: number): void => {
  if (heat === 'cold') {
    // Froide mais jamais perdue : un anneau d'ivoire sur un disque noir.
    p.arc(x, y, 0, 9, TONE.black);
    p.arc(x, y, 3.8, 6.2, TONE.ivory, 0.82);
    return;
  }
  if (heat === 'white') {
    star(p, x, y, 4, 13, 5.4, time * 4 + id, TONE.black);
    star(p, x, y, 4, 10.5, 3.6, time * 4 + id, TONE.ivory);
    return;
  }
  const r = 8.4 + Math.sin(time * 8 + id * 1.9) * 1.1;
  p.arc(x, y, 0, r + 4, TONE.sun, 0.22);
  p.poly([x, y - r - 2.2, x + r + 2.2, y, x, y + r + 2.2, x - r - 2.2, y], TONE.black);
  p.poly([x, y - r, x + r, y, x, y + r, x - r, y], TONE.copper);
  p.poly([x, y - r * 0.45, x + r * 0.45, y, x, y + r * 0.45, x - r * 0.45, y], TONE.sun);
};

/** Les balles plantées dans le quai et les murs : sous les silhouettes. */
export const drawFloorLead = (p: Painter, f: Frame, world: World): void => {
  f.state.balls.forEach((b, i) => {
    if (b.state !== 'planted' || b.host >= 0) return;
    const [x, y] = toView(b.x, b.y);
    p.arc(x, y + 2, 0, 9, TONE.black, 0.55, { squash: 0.55 });
    nugget(p, x, y, b.red ? 'red' : 'cold', world.time, i);
  });
};

/** Les balles dans un bouclier, à l'aller et au retour : au-dessus des silhouettes. */
export const drawFlyingLead = (p: Painter, f: Frame, world: World): void => {
  const alma = almaAt(f);
  f.state.balls.forEach((b, i) => {
    if (b.state === 'chamber') return;
    if (b.state === 'planted') {
      if (b.host < 0) return;
      const [x, y] = toView(b.x, b.y);
      nugget(p, x, y - 10, b.red ? 'red' : 'cold', world.time, i);
      return;
    }
    const at = ballAt(f, i);
    const [x, y] = toView(at.x, at.y);
    if (b.state === 'out') {
      const length = Math.hypot(b.vx, b.vy) || 1;
      const [tx, ty] = toView(at.x - (b.vx / length) * 24, at.y - (b.vy / length) * 24);
      cased(p, x, y - 20, tx, ty - 20, 3.4, TONE.ivory, 1, 1.6);
      p.arc(x, y - 20, 0, 3.6, TONE.ivory);
    }
  });
  // Les traînées de cuivre survivent un instant à leur balle.
  for (const [i, trail] of world.trails) {
    const b = f.state.balls[i];
    if (!b || trail.length === 0) continue;
    const hot = b.red && dist(trail[0]!.x, trail[0]!.y, alma.x, alma.y) <= f.tuning.heat.whiteRadius + 20;
    const heat: Heat = !b.red && b.state === 'return' ? 'cold' : hot ? 'white' : 'red';
    const points: number[] = [];
    for (const t of trail) points.push(...toView(t.x, t.y));
    p.ribbon(points, heat === 'white' ? 19 : 15, heat === 'cold' ? 0 : heat === 'red' ? 1 : 2);
    if (b.state === 'return') nugget(p, points[0]!, points[1]!, heat, world.time, i);
  }
};
