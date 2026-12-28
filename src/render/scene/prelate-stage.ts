// Le Prélat après ses phases : l'armure qui pend pour de bon, l'ouverture de 3 s qui se compte,
// et les charges qui restent à enchaîner.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { cased } from './marks.ts';

/** Une chaîne qui retient une plaque tombée : des maillons, un balancement. */
const strap = (p: Painter, ax: number, ay: number, bx: number, by: number, alpha: number): void => {
  p.capsule(ax, ay, bx, by, 3, TONE.black, alpha);
  for (let k = 1; k <= 4; k++) {
    const t = k / 5;
    p.arc(ax + (bx - ax) * t, ay + (by - ay) * t, 0.9, 2.2, TONE.ivory, alpha * 0.9);
  }
};

/** Dernier tiers : la fournaise à nu, les plaques qui pendent. Rien ne se referme, rien ne compte à rebours. */
export const hanging = (p: Painter, x: number, y: number, time: number, open: number, alpha: number, tint: RGB | undefined): void => {
  const beat = 1 + Math.sin(time * 9) * 0.09;
  const fire = (1.35 + 0.55 * open) * beat;
  p.sprite('furnace', x, y, { sx: fire, sy: fire, alpha, tint });
  // Les côtes de fer qui restent, devant la fournaise.
  for (const side of [-1, 1]) {
    p.capsule(x + side * 10, y - 26, x + side * 25, y + 2, 3.4, TONE.black, alpha);
    p.capsule(x + side * 25, y + 2, x + side * 12, y + 25, 3.4, TONE.black, alpha);
  }
  for (let k = -2; k <= 2; k++) {
    const swing = Math.sin(time * 2.6 + k * 1.7) * 0.11;
    const px = x + k * 14;
    const py = y + 19 - Math.abs(k) * 3;
    const rot = Math.PI / 2 - k * 0.2 + swing;
    const o = { rot, alpha };
    p.sprite('petal', px, py, { ...o, sx: 1.22, sy: 1.02, tint: TONE.ivory });
    p.sprite('petal', px, py, { ...o, sx: 1.06, sy: 0.84, tint });
  }
  for (const side of [-1, 1]) {
    const swing = Math.sin(time * 2.1 + side) * 5;
    const bx = x + side * 50 + swing;
    const by = y + 20;
    strap(p, x + side * 30, y - 26, bx, by, alpha);
    p.sprite('petal', bx, by - 4, { rot: Math.PI / 2 + swing * 0.04, sx: 1.34, sy: 1.14, alpha, tint: TONE.ivory });
    p.sprite('petal', bx, by - 4, { rot: Math.PI / 2 + swing * 0.04, sx: 1.18, sy: 0.98, alpha, tint });
  }
};

/** L'ouverture de 3 s : une barre d'ivoire qui se vide des deux bouts, au-dessus des cornes. `left` : de 1 à 0. */
export const openTimer = (p: Painter, x: number, y: number, left: number, alpha: number): void => {
  p.capsule(x - 36, y, x + 36, y, 7, TONE.black, alpha);
  p.capsule(x - 36, y, x + 36, y, 3, TONE.ivory, 0.2 * alpha);
  if (left > 0.01) p.capsule(x - 36 * left, y, x + 36 * left, y, 4, TONE.ivory, alpha);
};

/** Les charges à venir : autant de pointes, en vert-de-gris (elles annoncent un coup), tournées vers sa course. */
export const chainPips = (p: Painter, x: number, y: number, angle: number, count: number): void => {
  const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
  for (let i = 0; i < count; i++) {
    const cx = x + (i - (count - 1) / 2) * 24;
    for (const side of [-1, 1]) {
      cased(p, cx + ux * 7, y + uy * 7, cx - ux * 4 - uy * 8 * side, y - uy * 4 + ux * 8 * side, 3.6, TONE.danger, 1, 2);
    }
  }
};
