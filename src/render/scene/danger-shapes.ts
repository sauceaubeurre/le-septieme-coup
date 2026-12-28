// Les deux formes du danger : le secteur et le couloir. Contour franc, et un remplissage qui monte.
import type { Point } from '../../core/index.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';

const squash = VIEW.squash;

/** L'aplat passe sous les silhouettes, le liseré au-dessus : sinon on se perd dans la menace même. */
export type Part = 'fill' | 'edge';

/** `progress` : 0 à l'annonce, 1 au coup. `act` : le coup est en cours, la forme est pleine. `k` : voir `rim`. */
export const sector = (
  p: Painter, at: Point, radius: number, mid: number, half: number, progress: number, act: boolean, part: Part, k: number,
): void => {
  const [x, y] = toView(at.x, at.y);
  const o = { mid, half, squash };
  if (part === 'fill') {
    p.arc(x, y, 0, radius, TONE.danger, act ? 0.48 : 0.12, o);
    if (!act) p.arc(x, y, 0, radius * progress, TONE.danger, 0.24, o);
    return;
  }
  p.arc(x, y, radius - 1.5 - 3.5 * k, radius - 1.5 + 3.5 * k, TONE.black, 0.9, o);
  p.arc(x, y, radius - 1.5 - 2 * k, radius - 1.5 + 2 * k, TONE.danger, 1, o);
  if (half >= Math.PI) return;
  for (const side of [-half, half]) {
    const ex = x + Math.cos(mid + side) * radius;
    const ey = y + Math.sin(mid + side) * radius * squash;
    p.capsule(x, y, ex, ey, 3.2 * k, TONE.black, 0.9);
    p.capsule(x, y, ex, ey, 1.6 * k, TONE.danger);
  }
};

export const lane = (
  p: Painter, from: Point, to: Point, radius: number, progress: number, act: boolean, part: Part, k: number,
): void => {
  const [ax, ay] = toView(from.x, from.y);
  const [bx, by] = toView(to.x, to.y);
  if (part === 'fill') {
    p.capsule(ax, ay, bx, by, radius, TONE.danger, act ? 0.44 : 0.12, squash);
    if (!act) p.capsule(ax, ay, ax + (bx - ax) * progress, ay + (by - ay) * progress, radius, TONE.danger, 0.22, squash);
    return;
  }
  p.capsule(ax, ay, bx, by, radius - 1.5 + 3.5 * k, TONE.black, 0.9, squash, 7 * k);
  p.capsule(ax, ay, bx, by, radius - 1.5 + 2 * k, TONE.danger, 1, squash, 4 * k);
  // Des pointes avancent dans le sens de la charge.
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  if (length < 30) return;
  const ux = (to.x - from.x) / length;
  const uy = (to.y - from.y) / length;
  // Les pointes sont tracées à l'écran : le sol écrasé ne les déforme pas.
  const hx = (bx - ax) / (Math.hypot(bx - ax, by - ay) || 1);
  const hy = (by - ay) / (Math.hypot(bx - ax, by - ay) || 1);
  const size = Math.min(13, radius * 0.62);
  /** Une pointe de flèche échancrée : deux triangles, pointe devant et ailes en arrière. */
  const arrow = (x: number, y: number, s: number, color: RGB): void => {
    const tip = [x + hx * s * 1.25, y + hy * s * 1.25];
    const notch = [x - hx * s * 0.15, y - hy * s * 0.15];
    for (const side of [-1, 1]) {
      p.poly([...tip, x - hx * s * 0.85 - hy * s * side, y - hy * s * 0.85 + hx * s * side, ...notch], color);
    }
  };
  for (let d = 30 + ((progress * 80) % 56); d < length; d += 56) {
    const [x, y] = toView(from.x + ux * d, from.y + uy * d);
    arrow(x, y, size + 3, TONE.black);
    arrow(x, y, size, TONE.danger);
  }
};

/** L'encensoir qui tombe sur son cercle : chaîne, couvercle pointu, coupe ronde. */
export const censer = (p: Painter, x: number, y: number): void => {
  for (let k = 0; k < 4; k++) {
    const top = y - 17 - k * 10;
    p.capsule(x, top, x, top - 5, 3, TONE.black, 1 - k * 0.2);
    p.capsule(x, top, x, top - 5, 1.5, TONE.danger, 1 - k * 0.2);
  }
  p.arc(x, y, 0, 12, TONE.black);
  p.arc(x, y, 0, 9, TONE.danger);
  p.poly([x - 11, y - 2, x + 11, y - 2, x + 3.5, y - 17, x - 3.5, y - 17], TONE.black);
  p.poly([x - 8, y - 4, x + 8, y - 4, x + 2, y - 14, x - 2, y - 14], TONE.danger);
  p.capsule(x - 8, y - 2, x + 8, y - 2, 2, TONE.black);
  p.arc(x, y + 2, 0, 2.6, TONE.black);
};
