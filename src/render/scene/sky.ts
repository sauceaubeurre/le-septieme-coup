// Devant le soleil, hors du terrain : le train, et l'ombre du Prélat qui entre.
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import type { World } from '../world/world.ts';
import { drawScenery } from './scenery.ts';
import { drawTrain } from './train.ts';

const HORIZON = 180;
/** Une ombre portée sur le ciel, pas un second Prélat : brune, et vite effacée. */
const SHADE = mix(TONE.black, TONE.ground, 0.3);

export const drawSky = (p: Painter, world: World): void => {
  drawScenery(p, world);
  drawTrain(p, world);
  for (const b of world.bursts) {
    if (b.kind !== 'entrance') continue;
    const k = Math.min(1, b.age / 0.55);
    const rise = 1 - (1 - k) * (1 - k) * (1 - k);
    const alpha = Math.min(0.92, (b.life - b.age) / 0.6);
    const s = 1.12 * rise;
    const x = b.x - 170;
    const up = (h: number): number => HORIZON - h * s;
    p.sprite('tower', x - 58, up(52), { sy: s, sx: 1.1, alpha, tint: SHADE });
    p.sprite('mace', x + 52, up(74), { rot: -1.9, sx: 1.2, sy: 1.2, alpha, tint: SHADE });
    p.sprite('skirt', x, up(0), { sx: 1.2, sy: s, alpha, tint: SHADE });
    p.sprite('torso', x, up(66), { sx: 1.2, sy: s, alpha, tint: SHADE });
    p.arc(x, up(66), 0, 20 * rise, SHADE, alpha);
    for (const side of [-1, 1]) p.sprite('pauldron', x + side * 42, up(90), { sx: 1.2, sy: s, rot: side * 0.3, alpha, tint: SHADE });
    p.sprite('horns', x, up(HORIZON - 68), { sx: 1.3, sy: s, alpha, tint: SHADE });
    p.sprite('helm', x, up(HORIZON - 68), { sx: 1.2, sy: s, alpha, tint: SHADE });
    // La visière s'allume quand il a fini de monter.
    if (k >= 1) p.arc(x, up(HORIZON - 68), 0, 5.5, TONE.ivory, alpha, { squash: 0.55 });
  }
};
