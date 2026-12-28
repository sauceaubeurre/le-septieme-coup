// Petites marques communes. Un polygone étoilé se remplit depuis son centre.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';

export const star = (
  p: Painter, x: number, y: number, points: number, outer: number, inner: number,
  turn: number, color: RGB, alpha = 1, squash = 1,
): void => {
  const out = [x, y];
  for (let i = 0; i <= points * 2; i++) {
    const a = turn + (i * Math.PI) / points;
    const r = i % 2 === 0 ? outer : inner;
    out.push(x + Math.cos(a) * r, y + Math.sin(a) * r * squash);
  }
  p.poly(out, color, alpha);
};

/** Trait cerné de noir : tout ce qui informe doit tenir sur la brique. */
export const cased = (
  p: Painter, ax: number, ay: number, bx: number, by: number, width: number,
  color: RGB, alpha = 1, casing = 2,
): void => {
  p.capsule(ax, ay, bx, by, width / 2 + casing, TONE.black, alpha);
  p.capsule(ax, ay, bx, by, width / 2, color, alpha);
};
