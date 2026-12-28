// Entre le pas précédent et le pas courant, selon `alpha`. Positions au sol.
import type { Enemy, Point } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { toView, VIEW } from '../projection.ts';

export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;

export const between = (a: Point, b: Point, k: number): Point => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) });

export const almaAt = (f: Frame): Point => between(f.previous.alma, f.state.alma, f.alpha);

export const enemiesBefore = (f: Frame): Map<number, Enemy> => new Map(f.previous.enemies.map((e) => [e.id, e]));

/** Une balle qui vient d'être tirée part de l'endroit du tir, pas de son ancienne place. */
export const ballAt = (f: Frame, index: number): Point => {
  const now = f.state.balls[index]!;
  const before = f.previous.balls[index];
  if (!before || before.state === 'chamber') return between({ x: now.fromX, y: now.fromY }, now, f.alpha);
  return between(before, now, f.alpha);
};

/** Direction d'un angle au sol, vue de trois quarts. */
export const screenAngle = (angle: number): number => Math.atan2(Math.sin(angle) * VIEW.squash, Math.cos(angle));

/** Où Alma se tient, et comment : pour le dessin, l'écharpe et le barillet à ses pieds. */
export const almaStance = (f: Frame, time: number) => {
  const a = f.state.alma;
  const before = f.previous.alma;
  const at = almaAt(f);
  const [x, y] = toView(at.x, at.y);
  const moving = Math.hypot(a.x - before.x, a.y - before.y) > 0.5;
  const bob = moving && a.dash === 0 ? Math.abs(Math.sin(time * 12)) * 2.4 : 0;
  const flip = Math.cos(a.aim) >= 0 ? 1 : -1;
  return { x, y: y - bob, ground: y, flip, aim: screenAngle(a.aim), vx: a.x - before.x, vy: (a.y - before.y) * VIEW.squash };
};
