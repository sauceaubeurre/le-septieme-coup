// Le Thuriféraire : chape évasée à deux bandes d'ivoire, barrette carrée, et l'encensoir au bout de sa chaîne.
// Au repos il se balance ; avant la braise il tournoie au-dessus de sa tête, rougeoyant de vert-de-gris.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { lantern } from './lantern.ts';
import { HEAD, up } from './posture.ts';
import type { Figure, Posture } from './posture.ts';

/** Longueur de la chaîne, et centre de la coupe sous l'anneau (px de vue). */
const CHAIN = 17;
const BOWL = 14;

const chain = (p: Painter, ax: number, ay: number, bx: number, by: number, alpha: number): void => {
  p.capsule(ax, ay, bx, by, 2.2, TONE.black, alpha);
  for (let k = 1; k <= 3; k++) {
    const t = k / 4;
    p.arc(ax + (bx - ax) * t, ay + (by - ay) * t, 0, 1.2, TONE.ivory, alpha);
  }
};

export const drawThurifer = (p: Painter, f: Figure, s: Posture, tint: RGB | undefined): void => {
  const side = s.cx > -0.25 ? 1 : -1;
  const whirl = s.tele && f.e.attack === 'ember';
  // La main : basse au repos, levée pour faire tournoyer, tendue vers Alma au lancer.
  const hx = s.x + side * (s.act ? 26 : whirl ? 9 : 21);
  const hy = s.y - (s.dead ? 6 : whirl ? 70 : s.act ? 40 : 36);
  const turn = (f.e.time + f.time) * 0.42 * side;
  const swing = f.m.sway.x + side * 0.3;
  const cx = whirl ? hx + Math.cos(turn) * 25 : hx + Math.sin(swing) * CHAIN;
  const cy = whirl ? hy + Math.sin(turn) * 12 : s.dead ? hy : hy + Math.cos(swing) * CHAIN;
  const angle = Math.atan2(hx - cx, cy - hy);

  const censer = (): void => {
    const [sx, sy] = up(s, 30);
    if (!s.dead) p.capsule(sx + side * 6, sy, hx, hy, 3, TONE.black, f.alpha);
    chain(p, hx, hy, cx, cy, f.alpha);
    const mx = cx - Math.sin(angle) * BOWL;
    const my = cy + Math.cos(angle) * BOWL;
    if (s.danger) p.sprite('glow', mx, my, { sx: 0.8 + s.progress * 0.5, sy: 0.8 + s.progress * 0.5, tint: TONE.danger, alpha: 0.6 });
    p.sprite('censer', cx, cy, { rot: angle, alpha: f.alpha, tint });
    if (!s.danger) return;
    // La braise se forme dans l'encensoir : une bille cernée qui enfle avant de partir.
    p.arc(mx, my, 0, 3 + 4.5 * s.progress, TONE.black, f.alpha);
    p.arc(mx, my, 0, 1.8 + 3.8 * s.progress, TONE.danger, f.alpha);
  };

  if (s.away) censer();
  p.sprite('cope', s.x, s.y, { rot: s.tilt, alpha: f.alpha, tint });
  lantern(p, s, HEAD.thurifer, 1, f.alpha, tint);
  const [bx, by] = up(s, HEAD.thurifer + 15);
  p.sprite('biretta', bx, by, { rot: s.tilt, alpha: f.alpha, tint });
  if (!s.away) censer();
};
