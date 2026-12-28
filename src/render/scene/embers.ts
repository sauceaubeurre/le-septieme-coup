// Les braises. En vol vers Alma : pointe pleine cernée de noir, vert-de-gris. Renvoyées par la pelle : une
// flamme à l'encre du soleil, cœur de charbon noir (le plomb a le cœur clair). La forme le dit autant que la couleur.
import type { Ember } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { toView } from '../projection.ts';
import { between, screenAngle } from '../world/pose.ts';

/** Une goutte pointée vers `dir` : un demi-cercle à l'arrière, la pointe devant. */
export const drop = (p: Painter, x: number, y: number, dir: number, r: number, color: RGB): void => {
  const out = [x + Math.cos(dir) * r * 2.1, y + Math.sin(dir) * r * 2.1];
  for (let i = 0; i <= 8; i++) {
    const a = dir + Math.PI / 2 + (i * Math.PI) / 8;
    out.push(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  p.poly(out, color);
};

const hostile = (p: Painter, x: number, y: number, dir: number, time: number, id: number, k: number): void => {
  const beat = (1 + Math.sin(time * 16 + id) * 0.08) * k;
  // La traînée : trois braises qui refroidissent derrière, pour lire le sens d'un coup d'œil.
  for (let i = 3; i >= 1; i--) {
    const bx = x - Math.cos(dir) * (8 + i * 8) * k;
    const by = y - Math.sin(dir) * (8 + i * 8) * k;
    p.arc(bx, by, 0, (6.2 - i * 1.3) * k, TONE.black, 0.95 - i * 0.2);
    p.arc(bx, by, 0, (3.9 - i * 0.9) * k, TONE.danger, 1 - i * 0.24);
  }
  drop(p, x, y, dir, 12.5 * beat, TONE.black);
  drop(p, x, y, dir, 9 * beat, TONE.danger);
  p.arc(x, y, 0, 2.6 * k, TONE.black);
};

/** Une langue de flamme : base large sur le charbon, pointe loin derrière. */
const tongue = (p: Painter, x: number, y: number, dir: number, long: number, half: number, color: RGB): void => {
  const [ux, uy] = [Math.cos(dir), Math.sin(dir)];
  p.poly([x - uy * half, y + ux * half, x + ux * long, y + uy * long, x + uy * half, y - ux * half], color);
};

const friendly = (p: Painter, x: number, y: number, dir: number, time: number, id: number, k: number): void => {
  for (const [side, long] of [[-0.5, 27], [0.5, 25], [0, 40]] as const) {
    const flick = 1 + 0.26 * Math.sin(time * 31 + id + long);
    const back = dir + Math.PI + side * (1 + 0.2 * Math.sin(time * 23 + side * 5));
    tongue(p, x, y, back, (long * flick + 3) * k, 10.5 * k, TONE.black);
    tongue(p, x, y, back, long * flick * k, 7.5 * k, TONE.sun);
  }
  p.arc(x, y, 0, 14 * k, TONE.black);
  p.arc(x, y, 0, 11.4 * k, TONE.sun);
  p.arc(x, y, 0, 6.6 * k, TONE.black);
  // La braise au cœur du charbon, sa pointe en arrière.
  drop(p, x, y, dir + Math.PI, 2.5 * k, TONE.ivory);
};

/** `thick` : la braise grossit sur les petits écrans, pour rester lisible. */
export const drawEmbers = (p: Painter, f: Frame, time: number, thick: number): void => {
  const before = new Map<number, Ember>(f.previous.embers.map((m) => [m.id, m]));
  const k = Math.min(1.5, thick);
  for (const m of f.state.embers) {
    const q = before.get(m.id) ?? { x: m.x - m.vx, y: m.y - m.vy };
    const at = between(q, m, f.alpha);
    const [x, y] = toView(at.x, at.y);
    const dir = screenAngle(Math.atan2(m.vy, m.vx));
    if (m.returned) friendly(p, x, y, dir, time, m.id, k);
    else hostile(p, x, y, dir, time, m.id, k);
  }
};
