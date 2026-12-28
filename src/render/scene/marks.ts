// Petites marques communes. Un polygone étoilé se remplit depuis son centre.
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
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

/** La cendre du plomb que l'encens a mouché : terne, jamais au-dessus du plomb rouge. */
export const ASH = mix(TONE.ivory, TONE.ground, 0.3);

/** Un anneau brisé, son éclat écarté de la cassure : le signe du plomb éteint, au sol comme au barillet. */
export const broken = (p: Painter, x: number, y: number, r0: number, r1: number, alpha = 1): void => {
  const gap = (r1 - r0) * 0.55;
  p.arc(x, y, r0, r1, ASH, alpha, { mid: Math.PI * 0.75, half: 2.05 });
  p.arc(x + gap, y - gap, r0, r1, ASH, alpha, { mid: -Math.PI / 4, half: 0.5 });
};

/** Grossissement des bords (annonces, encens) : sous 2 px d'écran à l'endroit le plus écrasé, un trait ne tient
 * plus son contraste de 3:1 (GDD § 5). `thick` vaut 1 au bureau, 1,7 sur un téléphone. */
export const rim = (thick: number): number => 1 + (thick - 1) * 1.75;

/** Trait cerné de noir : tout ce qui informe doit tenir sur la brique. */
export const cased = (
  p: Painter, ax: number, ay: number, bx: number, by: number, width: number,
  color: RGB, alpha = 1, casing = 2,
): void => {
  p.capsule(ax, ay, bx, by, width / 2 + casing, TONE.black, alpha);
  p.capsule(ax, ay, bx, by, width / 2, color, alpha);
};
