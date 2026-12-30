// Où le robot veut aller : reculer, faire la ronde, ou se placer pour que sa cible soit sur les fils.
import { angleDiff, clamp, dist, TAU } from '../../src/core/index.ts';
import type { Ball, Enemy, GameState, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import { metronome } from './metronome.ts';
import { routine } from './routine.ts';
import { melee, wall } from './move-m2.ts';
import type { Profile } from './profiles.ts';
import { flankBand, stickGoal } from './stick.ts';

export interface Scene {
  s: GameState; t: Tuning; p: Profile; m: Memory;
  live: Enemy[]; boss: Enemy | undefined; target: Enemy; closed: boolean;
  planted: Ball[]; out: number; chambers: number;
}
export interface Goal { x: number; y: number; dash: [number, number] | null }

const mean = (values: number[]): number => values.reduce((a, b) => a + b, 0) / values.length;

const kite = ({ s, t, live }: Scene): Goal => {
  const a = s.alma;
  const { width, height } = t.arena;
  let fx = 0;
  let fy = 0;
  const push = (x: number, y: number, d: number, weight: number): void => {
    fx -= ((x - a.x) / d / d) * weight;
    fy -= ((y - a.y) / d / d) * weight;
  };
  for (const e of live) push(e.x, e.y, dist(a.x, a.y, e.x, e.y) || 1, 1);
  for (const [x, y] of [[0, a.y], [width, a.y], [a.x, 0], [a.x, height]] as const) {
    push(x, y, Math.max(12, dist(a.x, a.y, x, y)), 0.9);
  }
  return { x: a.x + fx * 1e5, y: a.y + fy * 1e5, dash: null };
};

/** Tourne autour d'un centre, et repart dans l'autre sens contre un mur. */
const around = (sc: Scene, cx: number, cy: number, radius: number): Goal => {
  const { s, t, m } = sc;
  const a = s.alma;
  const { width, height } = t.arena;
  const angle = Math.atan2(a.y - cy, a.x - cx) + m.orbit * 0.5;
  let x = cx + Math.cos(angle) * radius;
  let y = cy + Math.sin(angle) * radius;
  if (x < 40 || x > width - 40 || y < 40 || y > height - 40) {
    x = clamp(x, 60, width - 60);
    y = clamp(y, 60, height - 60);
    if (dist(a.x, a.y, x, y) < 30) m.orbit = -m.orbit;
  }
  return { x, y, dash: null };
};

const place = (sc: Scene): Goal => {
  const { s, t, p, m, target, closed, planted, out, chambers } = sc;
  const a = s.alma;
  if (p.auto) return around(sc, target.x, target.y, p.distance);
  let x = a.x;
  let y = a.y;
  let dash: Goal['dash'] = null;
  if ((p.magazine ? out < p.magazine : chambers > 0) && !s.salvo) {
    const angle = Math.atan2(target.y - a.y, target.x - a.x) + TAU / 2 + m.orbit * 0.35;
    const away = p.through && closed ? 130 : 270;
    x = target.x + Math.cos(angle) * away;
    y = target.y + Math.sin(angle) * away;
  } else if (p.through && closed && planted.some((b) => b.host === target.id)) {
    // Passer dans son dos, à la ruée si l'on est encore devant lui.
    x = target.x - Math.cos(target.facing) * p.distance;
    y = target.y - Math.sin(target.facing) * p.distance;
    const d = dist(a.x, a.y, x, y);
    const front = Math.abs(angleDiff(Math.atan2(a.y - target.y, a.x - target.x), target.facing)) < TAU / 4;
    if (d > 60 && d < 230 && front) dash = [(x - a.x) / d, (y - a.y) / d];
  } else if (planted.length) {
    const hot = p.reheat ? planted.filter((b) => !b.doused) : planted;
    const lead = hot.length ? hot : planted;
    const px = mean(lead.map((b) => b.x));
    const py = mean(lead.map((b) => b.y));
    const d = dist(px, py, target.x, target.y) || 1;
    x = target.x + ((target.x - px) / d) * p.distance;
    y = target.y + ((target.y - py) / d) * p.distance;
  }
  return { x: clamp(x, 40, t.arena.width - 40), y: clamp(y, 40, t.arena.height - 40), dash };
};

export const goalOf = (sc: Scene): Goal => {
  const blind = sc.p.metro && sc.boss ? metronome(sc, sc.boss) : null;
  if (blind) return blind;
  const rote = routine(sc);
  if (rote) return rote;
  if (sc.p.mode === 'melee') return melee(sc);
  if (sc.p.mode === 'wall') return wall(sc, place);
  if (sc.p.mode === 'kite') return kite(sc);
  if (sc.p.mode === 'place') return sc.p.band && sc.boss ? flankBand(sc, sc.boss, place(sc)) : place(sc);
  if (sc.p.mode === 'stick') return sc.boss ? stickGoal(sc, sc.boss) : place(sc);
  if (sc.p.mode !== 'orbit') return { x: sc.s.alma.x, y: sc.s.alma.y, dash: null };
  const cx = sc.boss?.x ?? mean(sc.live.map((e) => e.x));
  const cy = sc.boss?.y ?? mean(sc.live.map((e) => e.y));
  return around(sc, cx, cy, 240);
};

/** Direction de marche vers le but, en s'écartant des corps trop proches. */
export const steer = ({ s, p, live, boss }: Scene, goal: Goal): [number, number] => {
  if (p.mode === 'still' || p.mode === 'none') return [0, 0];
  const a = s.alma;
  let vx = goal.x - a.x;
  let vy = goal.y - a.y;
  const len = Math.hypot(vx, vy);
  if (len > 6) { vx /= len; vy /= len; } else { vx = 0; vy = 0; }
  // Collé, ou à la pelle, on ne s'écarte que des coups annoncés, jamais des corps : aucun ne blesse au contact.
  for (const e of (p.mode === 'stick' && boss) || p.mode === 'melee' ? [] : live) {
    const d = dist(a.x, a.y, e.x, e.y) || 1;
    const room = e.radius + (e.kind === 'prelate' ? 46 : 66);
    if (d >= room) continue;
    const w = 1.5 * (1 - d / room) * 1.6;
    vx -= ((e.x - a.x) / d) * w;
    vy -= ((e.y - a.y) / d) * w;
  }
  const n = Math.hypot(vx, vy);
  return n > 0.05 ? [vx / n, vy / n] : [0, 0];
};
