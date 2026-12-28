// Tout ce qui va blesser, en vert-de-gris. Mêmes formes que `core/foes/threat.ts`.
// Deux passes : les aplats au sol, puis les liserés par-dessus tout le reste.
import type { Enemy, Point, Tuning } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { toView } from '../projection.ts';
import type { World } from '../world/world.ts';
import { censer, lane, sector } from './danger-shapes.ts';
import type { Part } from './danger-shapes.ts';
import { rays, rings } from './danger-waves.ts';
import type { Figure } from './posture.ts';

/** Jusqu'où va la charge avant le mur où le moteur l'arrête. */
const reach = (e: Enemy, at: Point, max: number, t: Tuning): number => {
  const m = t.boss.charge.wall;
  const limit = (pos: number, dir: number, size: number): number =>
    Math.abs(dir) < 1e-3 ? max : Math.max(12, ((dir > 0 ? size - m : m) - pos) / dir);
  return Math.min(max, limit(at.x, Math.cos(e.facing), t.arena.width), limit(at.y, Math.sin(e.facing), t.arena.height));
};

const along = (at: Point, angle: number, d: number): Point => ({ x: at.x + Math.cos(angle) * d, y: at.y + Math.sin(angle) * d });

const attack = (p: Painter, e: Enemy, at: Point, f: Frame, progress: number, act: boolean, part: Part): void => {
  const t = f.tuning;
  if (e.attack === 'thrust') {
    const spec = t.minions[e.kind === 'shield' ? 'shield' : 'penitent'];
    sector(p, at, spec.reach, e.facing, spec.halfArc, progress, act, part);
  } else if (e.attack === 'sweep') sector(p, at, t.boss.sweepRange, e.facing, t.boss.sweepHalf, progress, act, part);
  else if (e.attack === 'spin') sector(p, at, t.boss.spinRange, 0, Math.PI, progress, act, part);
  else if (e.attack === 'charge') {
    const length = reach(e, at, Math.max(12, t.boss.charge.max - (act ? e.run : 0)), t);
    lane(p, at, along(at, e.facing, length), t.boss.charge.hit - t.alma.radius, progress, act, part);
  } else if (e.attack === 'rush') {
    const length = Math.max(12, t.minions.duelist.reach - (act ? e.time * t.rush.speed : 0));
    lane(p, at, along(at, e.facing, length), t.rush.hit - t.alma.radius, progress, act, part);
  }
};

export const drawDanger = (p: Painter, f: Frame, world: World, figures: readonly Figure[], part: Part): void => {
  for (const fig of figures) {
    const { e, m } = fig;
    if (e.hp <= 0 || (e.phase !== 'tele' && e.phase !== 'act')) continue;
    const progress = e.phase === 'tele' ? Math.min(1, (e.time + f.alpha) / Math.max(1, e.duration)) : 1;
    attack(p, e, { x: m.x, y: m.y }, f, progress, e.phase === 'act', part);
  }
  for (const z of f.state.zones) {
    sector(p, z, z.r, 0, Math.PI, Math.min(1, (z.time + f.alpha) / Math.max(1, z.delay)), false, part);
    if (part === 'fill') continue;
    const [x, y] = toView(z.x, z.y);
    censer(p, x, y - 140 * Math.max(0, 1 - z.time / z.delay));
  }
  if (part === 'fill') return;
  rings(p, f, world, figures);
  rays(p, world, figures);
};
