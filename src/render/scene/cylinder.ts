// Le barillet d'Alma : chaque chambre dit où est sa balle. Ouvert tant que rien n'est rentré.
import type { Ball } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { World } from '../world/world.ts';
import { SMOKE } from './incense.ts';

/** Chambrée : balle pleine. Partie : vide. Plantée : pointe de cuivre, ou trois bouffées si éteinte. Au retour : à moitié. */
const chamber = (p: Painter, x: number, y: number, r: number, ball: Ball, alpha: number): void => {
  p.arc(x, y, 0, r + 1.5, TONE.ivory, 0.5 * alpha);
  p.arc(x, y, 0, r, TONE.black, alpha);
  if (ball.state === 'chamber') {
    p.arc(x, y, 0, r - 1, TONE.ivory, alpha);
    p.arc(x, y, 0, r * 0.3, TONE.black, alpha);
  } else if (ball.state === 'return') {
    p.arc(x, y, r - 3.6, r - 1.2, TONE.ivory, alpha);
  } else if (ball.state === 'planted' && ball.doused) {
    for (const [dx, dy] of [[-0.34, 0.18], [0.34, 0.18], [0, -0.3]] as const) p.arc(x + dx * r, y + dy * r, 0, 0.36 * r, SMOKE, alpha);
  } else if (ball.state === 'planted') {
    const k = r * 0.52;
    p.poly([x, y - k, x + k, y, x, y + k, x - k, y], ball.red ? TONE.sun : TONE.dim, alpha);
  }
};

export const drawCylinder = (p: Painter, f: Frame, world: World, x: number, y: number, k: number, alpha: number): void => {
  const open = f.tuning.rules.openBarrel && f.state.salvo !== null && !f.state.salvo.first;
  const radius = 17 * k;
  const cx = x + (open ? 15 * k : 0);
  const cy = y - (open ? 7 * k : 0);
  if (open) p.capsule(x - 24 * k, y + 14 * k, cx, cy, 4 * k, TONE.ivory, alpha);
  p.arc(cx, cy, 0, radius + 12 * k, TONE.black, alpha);
  p.arc(cx, cy, radius + 9.5 * k, radius + 11.5 * k, TONE.ivory, alpha);
  const count = f.state.balls.length;
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + ((i + Math.max(0, world.barrel.x) * 0.9) * Math.PI * 2) / count;
    const size = Math.min(7.2, 40 / count) * k;
    chamber(p, cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, size, f.state.balls[i]!, alpha);
  }
  p.arc(cx, cy, 0, 4.5 * k, TONE.ivory, alpha);
};

/** Le même barillet, en six points sous ses bottes : les yeux restent sur Alma. */
export const drawPips = (p: Painter, f: Frame, x: number, y: number): void => {
  const { balls } = f.state;
  if (balls.every((b) => b.state === 'chamber')) return;
  const open = f.state.salvo !== null && !f.state.salvo.first;
  balls.forEach((b, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / balls.length;
    const spread = open ? 1.35 : 1;
    const px = x + Math.cos(a) * 10 * spread;
    const py = y + 20 + Math.sin(a) * 7.5 * spread;
    p.arc(px, py, 0, 4.2, TONE.black);
    if (b.state === 'chamber') p.arc(px, py, 0, 2.8, TONE.ivory);
    else p.arc(px, py, 1.5, 2.7, TONE.ivory, 0.45);
  });
};
