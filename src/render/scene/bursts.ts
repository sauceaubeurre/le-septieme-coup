// Les effets brefs au-dessus des silhouettes : éclair de bouche, septième balle, chocs.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { VIEW } from '../projection.ts';
import type { Burst } from '../world/types.ts';
import type { World } from '../world/world.ts';
import { cased, star } from './marks.ts';
import { verdict } from './verdicts.ts';

/** La balle que personne n'a tirée : elle arrive dans le dos et éclate. */
const seventh = (p: Painter, b: Burst, k: number): void => {
  const fade = (1 - k) * (1 - k);
  const travel = Math.min(1, b.age / 0.045);
  const fx = b.x + Math.cos(b.angle) * 270 * b.size;
  const fy = b.y + Math.sin(b.angle) * 270 * b.size;
  const tx = fx + (b.x - fx) * travel;
  const ty = fy + (b.y - fy) * travel;
  const wide = (1 - k) * b.size;
  p.capsule(fx, fy, tx, ty, 11 * wide, TONE.black, Math.min(1, fade * 2));
  p.capsule(fx, fy, tx, ty, 7.5 * wide, TONE.sun, Math.min(1, fade * 2));
  p.capsule(fx, fy, tx, ty, 3.6 * wide, TONE.ivory, Math.min(1, fade * 2.4));
  if (travel < 1) return;
  const grow = 1 - (1 - Math.min(1, b.age / 0.14)) ** 2;
  star(p, b.x, b.y, 11, (26 + 84 * grow) * b.size, 17 * b.size, b.angle, TONE.sun, fade);
  star(p, b.x, b.y, 8, (18 + 58 * grow) * b.size, 12 * b.size, -b.angle, TONE.ivory, Math.min(1, fade * 1.6));
};

export const drawBursts = (p: Painter, world: World): void => {
  for (const b of world.bursts) {
    const k = b.age / b.life;
    if (b.kind === 'muzzle') p.sprite('muzzle', b.x, b.y, { rot: b.angle, sx: 1.15, sy: 1.15 });
    else if (b.kind === 'seven') seventh(p, b, k);
    else if (b.kind === 'converge') {
      const r = b.size * (1 - k) + 16;
      p.arc(b.x, b.y, r, r + 9, TONE.black, 0.9);
      p.arc(b.x, b.y, r + 2, r + 7, TONE.ivory);
    } else if (b.kind === 'ping') {
      const r = b.size * (0.35 + 0.65 * k);
      p.arc(b.x, b.y, r - 3, r, b.color ?? TONE.ivory, 1 - k);
    } else if (b.kind === 'clank') {
      const r = b.size * (0.6 + k * 0.6);
      cased(p, b.x - r, b.y - r, b.x + r, b.y + r, 3.4, TONE.ivory, 1 - k * k);
      cased(p, b.x + r, b.y - r, b.x - r, b.y + r, 3.4, TONE.ivory, 1 - k * k);
    } else if (b.kind === 'cold' || b.kind === 'miss' || b.kind === 'notch') {
      verdict(p, b, k);
    } else if (b.kind === 'gutter') {
      const left = 1 - k;
      p.sprite('glow', b.x, b.y, { sx: b.size * (1 + k), sy: b.size * (1 + k), tint: TONE.sun, alpha: left });
      star(p, b.x, b.y, 4, 24 * left * b.size, 5 * left * b.size, b.angle, TONE.ivory);
    } else if (b.kind === 'swipe') {
      p.arc(b.x, b.y, b.size - 7, b.size, TONE.danger, 1 - k, { mid: b.angle, half: 0.62, squash: VIEW.squash });
    }
  }
};
