// Suit les ennemis et les balles : qui entre, qui sort, où sont les traînées.
import type { Enemy } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { spring } from '../fx/springs.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { donned } from './escort.ts';
import { almaAt, ballAt, between, enemiesBefore } from './pose.ts';
import { telegraph } from './telegraph.ts';
import type { World } from './world.ts';

const fall = (world: World, x: number, y: number, radius: number, big: boolean): void => {
  const [vx, vy] = toView(x, y);
  world.particles.spray({ kind: 'dust', x: vx, y: vy, count: big ? 26 : 7, speed: big ? 190 : 80, life: 0.5, size: radius * 0.45, color: TONE.dust });
  world.particles.spray({ kind: 'splinter', x: vx, y: vy, z: 24, count: big ? 30 : 6, speed: big ? 260 : 110, lift: 190, life: 0.7, size: big ? 9 : 5, color: TONE.black });
  world.bursts.push({ kind: 'blot', x: vx, y: vy, angle: world.random() * 6, age: 0, life: big ? 9 : 4, size: radius });
};

/** Où le pendule doit aller : la cloche qu'on tire pendant l'annonce, l'encensoir qui se balance. */
const swayTarget = (e: Enemy, time: number): number => {
  if (e.hp <= 0) return 0;
  if (e.kind === 'ringer') {
    if (e.phase !== 'tele') return Math.sin(time * 2.4 + e.id) * 0.1;
    return Math.sin(e.time * 0.21) * 0.8 * Math.min(1, 0.35 + (e.time / Math.max(1, e.duration)) * 1.2);
  }
  return e.kind === 'thurifer' ? Math.sin(time * 2.7 + e.id) * 0.5 : 0;
};

export const trackFoes = (world: World, f: Frame): void => {
  const before = enemiesBefore(f);
  const seen = new Set<number>();
  for (const e of f.state.enemies) {
    seen.add(e.id);
    const p = before.get(e.id) ?? e;
    const at = between(p, e, f.alpha);
    let m = world.foes.get(e.id);
    if (!m) {
      m = {
        kind: e.kind, x: at.x, y: at.y, radius: e.radius, facing: e.facing,
        born: world.started ? world.time : -10, flinch: 0, flash: 0, holdX: at.x, holdY: at.y,
        moving: false, notches: 0, pop: spring(), open: spring(), sway: spring(),
      };
      world.foes.set(e.id, m);
    }
    m.moving = Math.hypot(e.x - p.x, e.y - p.y) > 0.15;
    Object.assign(m, { x: at.x, y: at.y, facing: e.facing });
    const shown = f.preview ? (f.preview.notches[e.id] ?? 0) : f.state.salvo ? e.notches : 0;
    const count = Math.min(6, shown);
    if (count > m.notches) m.pop.v += count === 6 ? 26 : 11;
    m.notches = count;
    m.open.target = e.open > 0 ? 1 : 0;
    m.sway.target = swayTarget(e, world.time);
    m.tele = telegraph(m.tele, e, f.alpha);
  }
  for (const [id, m] of world.foes) {
    if (seen.has(id)) continue;
    if (!donned(f, m)) fall(world, m.x, m.y, m.radius, m.kind === 'prelate');
    world.foes.delete(id);
  }
};

export const trackTrails = (world: World, f: Frame): void => {
  f.state.balls.forEach((b, i) => {
    let trail = world.trails.get(i);
    if (b.state === 'return') {
      if (!trail) world.trails.set(i, (trail = []));
      const at = ballAt(f, i);
      const head = trail[0];
      if (!head || Math.hypot(head.x - at.x, head.y - at.y) > 2) trail.unshift({ x: at.x, y: at.y, t: world.time });
    }
    if (!trail) return;
    while (trail.length && world.time - trail[trail.length - 1]!.t > 0.15) trail.pop();
  });
};

export const trackGhosts = (world: World, f: Frame): void => {
  if (f.state.alma.dash === 0 || f.dt === 0) return;
  const at = almaAt(f);
  const [x, y] = toView(at.x, at.y);
  const last = world.ghosts[world.ghosts.length - 1];
  if (!last || last.age > 0.022) world.ghosts.push({ x, y, age: 0, flip: Math.cos(f.state.alma.aim) < 0 });
};
