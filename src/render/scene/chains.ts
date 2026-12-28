// Les chaînes de l'escorte : des maillons noirs qui pendent entre le Prélat et ses blindés. Un coup sur lui
// les tend et les éclaire. Rien à voir avec les fils d'ivoire, droits et chevronnés.
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { along } from '../world/escort.ts';
import type { Tether } from '../world/escort.ts';
import type { World } from '../world/world.ts';

/** `k` : les maillons grossissent sur les petits écrans. */
const chain = (p: Painter, t: Tether, taut: number, light: RGB, k: number): void => {
  const count = Math.max(4, Math.min(24, Math.round(Math.hypot(t.bx - t.ax, t.by - t.ay) / (11 * k))));
  for (let i = 0; i < count; i++) {
    const [ax, ay] = along(t, i / count, taut);
    const [bx, by] = along(t, (i + 1) / count, taut);
    if (i % 2) {
      // Un maillon vu de chant : une barre.
      p.capsule(ax, ay, bx, by, 3.4 * k, TONE.black);
      p.capsule(ax, ay, bx, by, 1.4 * k, light);
    } else {
      // Un maillon de face : un anneau.
      p.arc((ax + bx) / 2, (ay + by) / 2, 1.8 * k, 7 * k, TONE.black);
      p.arc((ax + bx) / 2, (ay + by) / 2, 3.1 * k, 5.4 * k, light);
    }
  }
  // La manille rivée sur le blindé.
  p.arc(t.bx, t.by, 0, 9 * k, TONE.black);
  p.arc(t.bx, t.by, 3.8 * k, 6.6 * k, light);
};

export const drawChains = (p: Painter, world: World, thick: number): void => {
  const taut = Math.max(0, Math.min(1, world.tug.x));
  const light = mix(TONE.dim, TONE.ivory, taut);
  for (const t of world.tethers.values()) chain(p, t, taut, light, Math.min(1.5, thick));
};
