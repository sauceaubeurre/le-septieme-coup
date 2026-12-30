// Ce que vaut une balle, en une forme chacune : raté (un tiret sous un nuage gris), froid sans cran (anneau
// troué, quatre arcs), cran validé (losange plein qui monte). Aucune ne repose sur la couleur.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { Burst } from '../world/types.ts';
import { cased } from './marks.ts';

const miss = (p: Painter, b: Burst, k: number): void => {
  const fade = 1 - k * k;
  const y = b.y - 10 * k;
  cased(p, b.x - b.size * 0.6, y, b.x + b.size * 0.6, y, 3.6, TONE.ivory, fade * 0.8, 2.4);
};

const cold = (p: Painter, b: Burst, k: number): void => {
  const r = b.size * (0.7 + 0.5 * k);
  for (let i = 0; i < 4; i++) {
    const o = { mid: (i * Math.PI) / 2 + 0.79, half: 0.42 };
    p.arc(b.x, b.y, r - 3.4, r + 2.6, TONE.black, 1 - k, o);
    p.arc(b.x, b.y, r - 1.8, r + 1, TONE.ivory, 1 - k, o);
  }
};

const notch = (p: Painter, b: Burst, k: number): void => {
  const r = b.size * (1 - 0.35 * k);
  const y = b.y - 26 * k;
  const diamond = (size: number, color: typeof TONE.ivory): void =>
    p.poly([b.x, y - size, b.x + size * 0.7, y, b.x, y + size, b.x - size * 0.7, y], color, 1 - k * k);
  diamond(r * 0.82, TONE.black);
  diamond(r * 0.6, TONE.ivory);
};

export const verdict = (p: Painter, b: Burst, k: number): void => {
  if (b.kind === 'miss') miss(p, b, k);
  else if (b.kind === 'cold') cold(p, b, k);
  else notch(p, b, k);
};
