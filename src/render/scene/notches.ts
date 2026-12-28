// Le petit barillet autour de chaque victime : un cran par balle, plein il claque et tourne.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { World } from '../world/world.ts';
import type { Figure } from './posture.ts';

export const drawNotches = (p: Painter, world: World, figures: readonly Figure[], thick: number): void => {
  for (const { e, m, x, y } of figures) {
    if (m.notches <= 0) continue;
    const boss = e.kind === 'prelate';
    const full = m.notches >= 6;
    const cy = y - (boss ? 66 : 24);
    const radius = (boss ? 68 : e.radius + 16) * (1 + Math.max(-0.25, m.pop.x) * 0.12);
    const bead = (boss ? 9.5 : full ? 6 : 5) * Math.min(1.5, thick);
    const spin = full ? world.time * 5.5 : -Math.PI / 2;
    const o = { squash: 0.82 };
    p.arc(x, cy, radius - 1.6, radius + 1.6, TONE.black, boss || full ? 0.8 : 0.45, o);
    if (full) {
      // Six sur six : un second anneau de soleil, épais, qui ne se confond avec rien.
      p.arc(x, cy, radius + bead + 2, radius + bead + 9, TONE.black, 1, o);
      p.arc(x, cy, radius + bead + 3.5, radius + bead + 7.5, TONE.sun, 1, o);
      for (let k = 0; k < 6; k++) {
        const a = spin + (k + 0.5) * (Math.PI / 3);
        const out = radius + bead + 15;
        p.capsule(x + Math.cos(a) * (out - 6), cy + Math.sin(a) * (out - 6) * 0.82,
          x + Math.cos(a) * (out + 5), cy + Math.sin(a) * (out + 5) * 0.82, 2.4, TONE.ivory);
      }
    }
    for (let i = 0; i < 6; i++) {
      const a = spin + (i * Math.PI) / 3;
      const bx = x + Math.cos(a) * radius;
      const by = cy + Math.sin(a) * radius * 0.82;
      if (i < m.notches) {
        const pop = i === m.notches - 1 ? 1 + Math.max(0, m.pop.x) * 0.45 : 1;
        p.arc(bx, by, 0, (bead + 2.6) * pop, TONE.black);
        p.arc(bx, by, 0, bead * pop, TONE.ivory);
        p.arc(bx, by, 0, bead * 0.32 * pop, TONE.black);
      } else if (boss) {
        p.arc(bx, by, 0, bead + 1, TONE.black, 0.88);
        p.arc(bx, by, bead - 2.4, bead - 0.9, TONE.ivory, 0.55);
      } else {
        p.arc(bx, by, 0, 3.6, TONE.black, 0.75);
        p.arc(bx, by, 0, 1.7, TONE.ivory, 0.6);
      }
    }
  }
};
