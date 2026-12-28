// L'ordre du GDD § 11 : sol, plomb, ombres, silhouettes, fils, étincelles, puis le liseré du danger et les braises.
import type { Frame } from '../contracts.ts';
import type { Painter, Xform } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { almaStance } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { drawAlma } from './alma.ts';
import { drawAlmaMarks } from './alma-marks.ts';
import { drawBossBar } from './bossbar.ts';
import { drawBursts } from './bursts.ts';
import { drawChains } from './chains.ts';
import { drawClouds, drawTosses } from './clouds.ts';
import { drawDanger } from './danger.ts';
import { drawEmbers } from './embers.ts';
import { drawDecals, drawGuards, drawShadows } from './floor.ts';
import { drawMinion } from './foes.ts';
import { drawGraze } from './graze.ts';
import { drawHud, HUD_WIDTH } from './hud.ts';
import type { HudSpot } from './hud.ts';
import { drawImpacts } from './impacts.ts';
import { drawGraves, drawIncense, drawRising } from './incense.ts';
import { drawFloorLead, drawFlyingLead } from './lead.ts';
import { drawMend } from './mend.ts';
import { drawNotches } from './notches.ts';
import type { Figure } from './posture.ts';
import { drawPrelate } from './prelate.ts';
import { drawSky } from './sky.ts';
import { drawSpecks } from './specks.ts';
import { drawSwing } from './swing.ts';
import { drawThreads } from './threads.ts';

const cast = (f: Frame, world: World): Figure[] => f.state.enemies.map((e) => {
  const m = world.foes.get(e.id)!;
  const held = m.flinch > 0;
  const [x, y] = toView(held ? m.holdX : m.x, held ? m.holdY : m.y);
  const age = world.time - m.born;
  const rise = e.rising > 0 ? 1 - e.rising / f.tuning.ringer.rising : 1;
  // Un mort relevé sort de terre en plein ; les autres apparaissent en fondu.
  return { e, m, x, y, time: world.time, alpha: rise >= 1 && age < 0.22 ? 0.25 + (age / 0.22) * 0.75 : 1, rise };
}).sort((a, b) => a.y - b.y);

/** L'interface s'efface quand quelqu'un passe dessous. */
const veil = (f: Frame, figures: readonly Figure[], spot: HudSpot): HudSpot => {
  const under = (x: number, y: number): boolean => x < spot.x + HUD_WIDTH * spot.k && y > spot.y - 40 * spot.k;
  const alma = toView(f.state.alma.x, f.state.alma.y);
  const covered = spot.y <= 720 && (under(...alma) || figures.some((g) => under(g.x, g.y)));
  return { ...spot, alpha: covered ? 0.4 : 1 };
};

/** Sur une fenêtre plus large que 16:9, le train entre et sort par les bandes : on les repeint. */
const cover = (p: Painter, view: Xform): void => {
  const side = view.ox / view.scale;
  if (side < 1) return;
  const ink = mix(TONE.black, [0, 0, 0], 0.4);
  for (const x of [-side, 1280]) p.poly([x, 0, x + side, 0, x + side, 720, x, 720], ink);
};

export const drawScene = (p: Painter, f: Frame, world: World, view: Xform, hud: HudSpot, thick: number): void => {
  const calm = world.calm();
  p.begin(view, {
    time: world.time, rise: world.rise, flash: world.flashSun > 0 ? 1 : 0,
    negative: world.negative > 0 ? 1 : 0, dim: world.dim, hurry: world.hurry,
  });
  const figures = cast(f, world);
  const stance = almaStance(f, world.time);
  // La partie finie, plus rien ne menace : on retire les annonces figées.
  const live = f.state.status === 'play';

  p.layer('floor');
  drawSky(p, world);
  drawDecals(p, world);
  drawGraves(p, f, figures, world.time);
  drawIncense(p, f, figures, calm ? 0 : world.time, thick);
  drawClouds(p, f, world, thick);
  if (live) drawDanger(p, f, world, figures, 'fill', thick);
  drawShadows(p, f, figures, stance.x, stance.ground);
  drawRising(p, figures);
  drawGuards(p, f, figures);
  drawFloorLead(p, f, world, thick);
  drawSpecks(p, world.particles, true);

  p.layer('ink', calm ? 1 : world.shift);
  let alma = false;
  for (const fig of figures) {
    if (!alma && fig.y > stance.ground) {
      drawAlma(p, f, world);
      alma = true;
    }
    if (fig.e.kind === 'prelate') drawPrelate(p, fig, f);
    else drawMinion(p, fig);
  }
  if (!alma) drawAlma(p, f, world);

  p.layer('hud');
  if (world.vignette > 0) {
    // Le coup reçu assombrit les bords : une trame d'abord, un aplat ensuite, jamais le centre.
    p.arc(640, 360, 560, 680, TONE.black, world.vignette * 0.45, { squash: 0.6, dots: true });
    p.arc(640, 360, 680, 1200, TONE.black, world.vignette * 0.3, { squash: 0.6 });
  }
  cover(p, view);
  drawBossBar(p, f, world, thick);
  drawHud(p, f, world, veil(f, figures, hud));

  p.layer('top');
  // Les chaînes passent devant les corps, sous le plomb et les fils.
  drawChains(p, world, thick);
  drawFlyingLead(p, f, world, thick);
  // Le croissant passe sur les corps, jamais sur les fils.
  drawSwing(p, f, world);
  drawThreads(p, f, world, thick);
  drawNotches(p, world, figures, thick);
  drawSpecks(p, world.particles, false);
  drawBursts(p, world);
  drawImpacts(p, world, stance);
  drawTosses(p, world);
  drawMend(p, world, thick);
  drawAlmaMarks(p, f, world, figures);
  drawGraze(p, f, world);
  if (live) drawDanger(p, f, world, figures, 'edge', thick);
  if (live) drawEmbers(p, f, world.time, thick);
  p.end();
};
