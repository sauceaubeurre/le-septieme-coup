// L'ordre du GDD § 11 : sol, plomb, ombres, silhouettes, fils, étincelles, puis le liseré du danger.
import type { Frame } from '../contracts.ts';
import type { Painter, Xform } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { almaStance } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { drawAlma } from './alma.ts';
import { drawAlmaMarks } from './alma-marks.ts';
import { drawBursts } from './bursts.ts';
import { drawDanger } from './danger.ts';
import { drawDecals, drawGuards, drawShadows } from './floor.ts';
import { drawMinion } from './foes.ts';
import { drawHud } from './hud.ts';
import type { HudSpot } from './hud.ts';
import { drawFloorLead, drawFlyingLead } from './lead.ts';
import { drawNotches } from './notches.ts';
import type { Figure } from './posture.ts';
import { drawPrelate } from './prelate.ts';
import { drawSky } from './sky.ts';
import { drawSpecks } from './specks.ts';
import { drawThreads } from './threads.ts';

const cast = (f: Frame, world: World): Figure[] => f.state.enemies.map((e) => {
  const m = world.foes.get(e.id)!;
  const held = m.flinch > 0;
  const [x, y] = toView(held ? m.holdX : m.x, held ? m.holdY : m.y);
  const age = world.time - m.born;
  return { e, m, x, y, time: world.time, alpha: age < 0.22 ? 0.25 + (age / 0.22) * 0.75 : 1 };
}).sort((a, b) => a.y - b.y);

/** L'interface s'efface quand quelqu'un passe dessous. */
const veil = (f: Frame, figures: readonly Figure[], spot: HudSpot): HudSpot => {
  const under = (x: number, y: number): boolean => x < spot.x + 300 * spot.k && y > spot.y - 40 * spot.k;
  const alma = toView(f.state.alma.x, f.state.alma.y);
  const covered = spot.y <= 720 && (under(...alma) || figures.some((g) => under(g.x, g.y)));
  return { ...spot, alpha: covered ? 0.4 : 1 };
};

export const drawScene = (p: Painter, f: Frame, world: World, view: Xform, hud: HudSpot, thick: number): void => {
  const calm = world.calm();
  p.begin(view, {
    time: world.time, rise: world.rise, flash: world.flashSun > 0 ? 1 : 0,
    negative: world.negative > 0 ? 1 : 0, dim: world.dim, hurry: world.hurry,
  });
  const figures = cast(f, world);
  const stance = almaStance(f, world.time);

  p.layer('floor');
  drawSky(p, world);
  drawDecals(p, world);
  // La partie finie, plus rien ne menace : on retire les annonces figées.
  const live = f.state.status === 'play';
  if (live) drawDanger(p, f, world, figures, 'fill');
  drawShadows(p, f, figures, stance.x, stance.ground);
  drawGuards(p, f, figures);
  drawFloorLead(p, f, world);
  drawSpecks(p, world.particles, true);

  p.layer('ink', calm ? 1 : world.shift);
  let alma = false;
  for (const fig of figures) {
    if (!alma && fig.y > stance.ground) {
      drawAlma(p, f, world);
      alma = true;
    }
    if (fig.e.kind === 'prelate') drawPrelate(p, fig, f.tuning);
    else drawMinion(p, fig);
  }
  if (!alma) drawAlma(p, f, world);

  p.layer('hud');
  if (world.vignette > 0) {
    // Le coup reçu assombrit les bords : une trame d'abord, un aplat ensuite, jamais le centre.
    p.arc(640, 360, 560, 680, TONE.black, world.vignette * 0.45, { squash: 0.6, dots: true });
    p.arc(640, 360, 680, 1200, TONE.black, world.vignette * 0.3, { squash: 0.6 });
  }
  drawHud(p, f, world, veil(f, figures, hud));

  p.layer('top');
  drawFlyingLead(p, f, world);
  drawThreads(p, f, world, thick);
  drawNotches(p, world, figures, thick);
  drawSpecks(p, world.particles, false);
  drawBursts(p, world);
  drawAlmaMarks(p, f, world, figures);
  if (live) drawDanger(p, f, world, figures, 'edge');
  p.end();
};
