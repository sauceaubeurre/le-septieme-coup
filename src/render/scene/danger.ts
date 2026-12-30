// Tout ce qui va blesser, en vert-de-gris. Mêmes formes que `core/foes/threat.ts`.
// Deux passes : les aplats au sol, puis les liserés par-dessus tout le reste.
import type { Enemy, Point, Tuning } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { toView } from '../projection.ts';
import { fallKey } from '../world/falls.ts';
import type { World } from '../world/world.ts';
import { censer, lane, sector } from './danger-shapes.ts';
import type { Part } from './danger-shapes.ts';
import { rays, rings } from './danger-waves.ts';
import { rim } from './marks.ts';
import type { Figure } from './posture.ts';
import { volleyMarks } from './volley.ts';

/** Jusqu'où va la charge avant le mur où le moteur l'arrête. */
const reach = (e: Enemy, at: Point, max: number, t: Tuning): number => {
  const m = t.boss.charge.wall;
  const limit = (pos: number, dir: number, size: number): number =>
    Math.abs(dir) < 1e-3 ? max : Math.max(12, ((dir > 0 ? size - m : m) - pos) / dir);
  return Math.min(max, limit(at.x, Math.cos(e.facing), t.arena.width), limit(at.y, Math.sin(e.facing), t.arena.height));
};

const along = (at: Point, angle: number, d: number): Point => ({ x: at.x + Math.cos(angle) * d, y: at.y + Math.sin(angle) * d });

const attack = (p: Painter, e: Enemy, at: Point, f: Frame, progress: number, act: boolean, part: Part, thick: number): void => {
  const t = f.tuning;
  const k = rim(thick);
  if (e.attack === 'thrust') {
    const spec = t.minions[e.kind === 'shield' ? 'shield' : 'penitent'];
    sector(p, at, spec.reach, e.facing, spec.halfArc, progress, act, part, k);
  } else if (e.attack === 'sweep' || e.attack === 'burst') {
    sector(p, at, t.boss.sweepRange, e.facing, t.boss.sweepHalf, progress, act, part, k);
    // Couronné, au dernier tiers : huit pointes au bord de l'arc disent par où partiront les braises, au coup.
    if (e.attack === 'burst' && part === 'edge' && !act) volleyMarks(p, at, f.state.alma, t.boss, progress, f.state.step / 60, thick);
  } else if (e.attack === 'spin') sector(p, at, t.boss.spinRange, 0, Math.PI, progress, act, part, k);
  else if (e.attack === 'charge') {
    const length = reach(e, at, Math.max(12, t.boss.charge.max - (act ? e.run : 0)), t);
    lane(p, at, along(at, e.facing, length), t.boss.charge.hit - t.alma.radius, progress, act, part, k);
  } else if (e.attack === 'rush') {
    const length = Math.max(12, t.minions.duelist.reach - (act ? e.time * t.rush.speed : 0));
    lane(p, at, along(at, e.facing, length), t.rush.hit - t.alma.radius, progress, act, part, k);
  }
};

export const drawDanger = (p: Painter, f: Frame, world: World, figures: readonly Figure[], part: Part, thick: number): void => {
  for (const fig of figures) {
    const { e, m } = fig;
    if (e.hp <= 0 || (e.phase !== 'tele' && e.phase !== 'act')) continue;
    const progress = e.phase === 'tele' ? (m.tele?.shown ?? 0) : 1;
    attack(p, e, { x: m.x, y: m.y }, f, progress, e.phase === 'act', part, thick);
  }
  for (const z of f.state.zones) {
    // Une zone qui attend continue de se remplir et de tomber, plus lentement : elle ne recule ni ne se fige.
    const shown = world.falls.get(fallKey(z))?.shown ?? 0;
    sector(p, z, z.r, 0, Math.PI, shown, false, part, rim(thick));
    if (part === 'fill') continue;
    const [x, y] = toView(z.x, z.y);
    censer(p, x, y - 140 * (1 - shown));
  }
  if (part === 'fill') return;
  rings(p, f, world, figures, rim(thick));
  rays(p, world, figures);
};
