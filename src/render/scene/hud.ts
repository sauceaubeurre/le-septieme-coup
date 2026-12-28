// En bas : le cercueil et ses clous (les vies), le barillet (le plomb), la pelle et sa recharge.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import type { World } from '../world/world.ts';
import { drawCoffin } from './coffin.ts';
import { drawCylinder } from './cylinder.ts';
import { dryMarks, shovelFill, shovelIcon } from './swing.ts';

/** Origine au bord gauche du cercueil, à mi-hauteur ; `k` : agrandissement. */
export interface HudSpot { x: number; y: number; k: number; alpha: number }

/** Largeur de l'interface, pour savoir quand quelqu'un passe dessous. */
export const HUD_WIDTH = 345;

export const drawHud = (p: Painter, f: Frame, world: World, s: HudSpot): void => {
  drawCoffin(p, f, world, s);
  const shake = Math.sin(world.time * 70) * world.barrelShake * 14;
  drawCylinder(p, f, world, s.x + (250 + shake) * s.k, s.y - 4 * s.k, s.k, s.alpha);
  const ready = world.bursts.find((b) => b.kind === 'ready');
  const pop = ready ? 1 + 0.28 * (1 - ready.age / ready.life) : 1;
  const x = s.x + (324 + world.jolt.x) * s.k;
  shovelIcon(p, x, s.y - 3 * s.k, s.k * pop, shovelFill(f), s.alpha);
  dryMarks(p, world, x, s.y - 3 * s.k, s.k, s.alpha);
};
