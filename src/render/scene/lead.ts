// Le plomb : froid (anneau), rouge (losange qui bat), blanc (étoile qui tourne), éteint (anneau brisé qui fume).
import type { Ball, Heat } from '../../core/index.ts';
import { dist } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { almaAt, ballAt } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { broken, cased, star } from './marks.ts';

/** Hauteur de l'arme à l'écran, et distance au sol sur laquelle la balle redescend. */
const GUN = 20;
const DROP = 90;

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

/** Le filet de fumée : plus terne que celle des nuages, pour ne jamais passer devant le plomb rouge. */
const FUME = mix(TONE.ivory, TONE.ground, 0.5);

const puff = (p: Painter, x: number, y: number, r: number, alpha: number): void => {
  p.arc(x, y, 0, r + 1.8, TONE.black, alpha * 0.75);
  p.arc(x, y, 0, r, FUME, alpha);
};

/** Éteinte par l'encens, froide jusqu'au barillet (l'ordinaire, elle, rougira) : un anneau brisé, plus large que
 * le froid, d'où monte un filet de fumée qui ne le cache jamais. */
const snuffed = (p: Painter, x: number, y: number, time: number, id: number, k: number): void => {
  p.arc(x, y, 0, 12.5 * k, TONE.black);
  p.arc(x + 2.5 * k, y - 2.5 * k, 0, 11.5 * k, TONE.black);
  broken(p, x, y, 6 * k, 10 * k);
  for (let i = 0; i < 4; i++) {
    const u = (time * 0.7 + i / 4 + id * 0.37) % 1;
    puff(p, x + Math.sin(u * 6 + id) * 7 * u * k, y - (16 + u * 34) * k, (4.8 - u * 2.4) * k, 1 - u * 0.8);
  }
};

const resting = (p: Painter, x: number, y: number, b: Ball, world: World, i: number, k: number): void => {
  if (b.doused) snuffed(p, x, y, world.calm() ? 0 : world.time, i, k);
  else nugget(p, x, y, b.red ? 'red' : 'cold', world.time, i);
};

/** Les balles plantées dans le quai et les murs : sous les silhouettes. */
export const drawFloorLead = (p: Painter, f: Frame, world: World, thick: number): void => {
  const k = Math.min(1.3, thick);
  f.state.balls.forEach((b, i) => {
    if (b.state !== 'planted' || b.host >= 0) return;
    const [x, y] = toView(b.x, b.y);
    p.arc(x, y + 2, 0, 9, TONE.black, 0.55, { squash: 0.55 });
    resting(p, x, y, b, world, i, k);
  });
};

/** Les balles dans un bouclier, à l'aller et au retour : au-dessus des silhouettes. */
export const drawFlyingLead = (p: Painter, f: Frame, world: World, thick: number): void => {
  const alma = almaAt(f);
  const k = Math.min(1.3, thick);
  f.state.balls.forEach((b, i) => {
    if (b.state === 'chamber') return;
    if (b.state === 'planted') {
      if (b.host < 0) return;
      // Plantée là où elle a touché la silhouette.
      const [x, y] = toView(b.x, b.y);
      resting(p, x, y, b, world, i, k);
      return;
    }
    const at = ballAt(f, i);
    const [x, y] = toView(at.x, at.y);
    if (b.state === 'out') {
      const length = Math.hypot(b.vx, b.vy) || 1;
      const [tx, ty] = toView(at.x - (b.vx / length) * 24, at.y - (b.vy / length) * 24);
      // Elle part à hauteur d'arme et rejoint vite la ligne qui touche : au-delà, ce qu'on voit est ce qui compte.
      const lift = GUN * Math.max(0, 1 - dist(at.x, at.y, b.fromX, b.fromY) / DROP);
      cased(p, x, y - lift, tx, ty - lift, 3.4, TONE.ivory, 1, 1.6);
      p.arc(x, y - lift, 0, 3.6, TONE.ivory);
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
    if (b.state !== 'return') continue;
    if (!b.doused) {
      nugget(p, points[0]!, points[1]!, heat, world.time, i);
      continue;
    }
    // Éteinte, elle rentre en traînant sa fumée.
    for (let j = 2; j < trail.length; j += 2) {
      p.arc(points[j * 2]!, points[j * 2 + 1]!, 0, 7.5 * k * (1 - j / (trail.length * 1.6)), FUME, 0.85 * (1 - j / trail.length));
    }
    snuffed(p, points[0]!, points[1]!, world.calm() ? 0 : world.time, i, k);
  }
};
