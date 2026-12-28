// En bas : le cercueil et ses clous (les vies), le barillet (le plomb).
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { World } from '../world/world.ts';
import { drawCylinder } from './cylinder.ts';

/** Origine au bord gauche du cercueil, à mi-hauteur ; `k` : agrandissement. */
export interface HudSpot { x: number; y: number; k: number; alpha: number }

const coffin = (p: Painter, f: Frame, world: World, s: HudSpot): void => {
  const pt = (...xy: number[]): number[] => xy.map((v, i) => (i % 2 === 0 ? s.x + v * s.k : s.y + v * s.k));
  const max = f.tuning.alma.hp;
  const planted = max - Math.max(0, f.state.alma.hp);
  const shut = f.state.alma.hp <= 0;
  p.poly(pt(-5, -11, 33, -28, 216, -17, 216, 17, 33, 28, -5, 11), TONE.black, s.alpha);
  p.poly(pt(-2, -9, 34, -25, 213, -14, 213, 14, 34, 25, -2, 9), TONE.ivory, s.alpha);
  p.poly(pt(1, -7.5, 35, -22, 210, -12, 210, 12, 35, 22, 1, 7.5), TONE.black, s.alpha);
  // La croix du couvercle : gravée tant qu'Alma vit, franche quand la boîte est fermée.
  const weight = (shut ? 3.6 : 1.3) * s.k;
  const faint = (shut ? 1 : 0.3) * s.alpha;
  p.capsule(s.x + 22 * s.k, s.y, s.x + 204 * s.k, s.y, weight, TONE.ivory, faint);
  p.capsule(s.x + 55 * s.k, s.y - 18 * s.k, s.x + 55 * s.k, s.y + 18 * s.k, weight, TONE.ivory, faint);
  const gap = Math.min(33, 170 / Math.max(1, max));
  for (let i = 0; i < max; i++) {
    const x = s.x + (38 + i * gap) * s.k;
    if (i >= planted) {
      p.arc(x, s.y, 3.6 * s.k, 5.2 * s.k, TONE.ivory, 0.42 * s.alpha);
      continue;
    }
    // Le marteau : le clou tombe et s'enfonce sur son ressort.
    const lift = Math.max(-0.2, world.nails[i]?.x ?? 0);
    const y = s.y - lift * 34 * s.k;
    p.arc(x + 1.5 * s.k, y + 2 * s.k, 0, 10 * s.k, TONE.black, 0.9 * s.alpha);
    p.arc(x, y, 0, 9.4 * s.k, TONE.ivory, s.alpha);
    const a = 0.6 + i * 1.3;
    for (const turn of [a, a + Math.PI / 2]) {
      const dx = Math.cos(turn) * 6 * s.k;
      const dy = Math.sin(turn) * 6 * s.k;
      p.capsule(x - dx, y - dy, x + dx, y + dy, 1.3 * s.k, TONE.black, s.alpha);
    }
  }
};

export const drawHud = (p: Painter, f: Frame, world: World, s: HudSpot): void => {
  coffin(p, f, world, s);
  const shake = Math.sin(world.time * 70) * world.barrelShake * 14;
  drawCylinder(p, f, world, s.x + (250 + shake) * s.k, s.y - 4 * s.k, s.k, s.alpha);
};
