// La course de la masse, les fêlures de l'armure et les chandelles de l'étourdi.
import type { Tuning } from '../../core/index.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { screenAngle } from '../world/pose.ts';
import { star } from './marks.ts';
import type { Figure, Posture } from './posture.ts';

/** La main qui porte la masse, à l'écran : -1 à gauche, 1 à droite, toujours dans le dos du regard. */
export const maceSide = (s: Posture): number => (s.cx < -0.25 ? 1 : -1);

/** La masse dit d'où vient le coup : levée d'un côté avant le balayage, haute avant l'onde. */
export const maceAngle = (f: Figure, s: Posture, t: Tuning): number => {
  const { e, time } = f;
  const rest = maceSide(s) > 0 ? -0.95 : -2.2;
  if (s.dead) return 1.7;
  if (!s.tele && !s.act) return rest + Math.sin(time * 2.2) * 0.05;
  const ahead = screenAngle(e.facing);
  const done = s.act ? Math.min(1, e.time / Math.max(1, t.boss.strike)) : 0;
  if (e.attack === 'sweep' || e.attack === 'burst') return ahead - 1.9 + done * 3.8;
  if (e.attack === 'spin') return s.act ? ahead + done * Math.PI * 2 : -1.57 + Math.sin(time * 20) * 0.5 * s.progress;
  if (e.attack === 'charge') return ahead;
  if (e.attack === 'wave') return s.act ? 1.57 : -1.57 + Math.sin(time * 45) * 0.09 * s.progress;
  return -1.57 + Math.sin(time * 7) * 0.55;
};

const CRACKS: readonly (readonly number[])[] = [
  [-22, -18, -12, -9, -17, -1, -6, 8],
  [24, -12, 15, -6, 19, 4, 9, 13],
  [3, -26, 8, -17, 1, -12],
  [-14, 20, -4, 14, 4, 22, 14, 17],
];

/** La vie du Prélat se lit sur sa cuirasse : une fêlure par quart perdu. */
export const cracks = (p: Painter, x: number, y: number, health: number): void => {
  const count = health > 0.75 ? 0 : health > 0.5 ? 1 : health > 0.25 ? 3 : 4;
  for (const line of CRACKS.slice(0, count)) {
    for (let i = 0; i + 3 < line.length; i += 2) {
      p.capsule(x + line[i]!, y + line[i + 1]!, x + line[i + 2]!, y + line[i + 3]!, 1.1, TONE.sun);
    }
  }
};

export const daze = (p: Painter, x: number, y: number, time: number, size = 1): void => {
  for (let i = 0; i < 3; i++) {
    const a = time * 5 + (i * Math.PI * 2) / 3;
    star(p, x + Math.cos(a) * 26 * size, y + Math.sin(a) * 9 * size, 4, 6 * size, 2 * size, a, TONE.ivory);
  }
};

/** L'armure s'ouvre en corolle : six pétales s'écartent autour de la fournaise. */
export const corolla = (p: Painter, x: number, y: number, open: number, alpha: number, time: number): void => {
  const beat = 1 + Math.sin(time * 14) * 0.05;
  const fire = (0.9 + open * 1.1) * beat;
  p.sprite('furnace', x, y, { sx: fire, sy: fire, alpha: Math.min(1, open * 1.6) * alpha });
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 - Math.PI / 2 + open * 0.52;
    const off = open * 31;
    const size = 1 + open * 0.28;
    const px = x + Math.cos(a) * off;
    const py = y + Math.sin(a) * off;
    // Un liseré d'ivoire détache chaque pétale du corps noir.
    p.sprite('petal', px, py, { rot: a, sx: size * 1.16, sy: size * 1.16, alpha, tint: TONE.ivory });
    p.sprite('petal', px, py, { rot: a, sx: size, sy: size, alpha });
  }
};
