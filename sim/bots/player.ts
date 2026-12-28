// Un robot qui joue : choisir sa cible, tirer à côté du bouclier, se placer, s'écarter, rappeler.
import { angleDiff, dist, previewRecall } from '../../src/core/index.ts';
import type { Enemy, GameState, Input, Tuning } from '../../src/core/index.ts';
import { dodge } from './dodge.ts';
import type { Memory } from './memory.ts';
import { goalOf, steer } from './move.ts';
import type { Scene } from './move.ts';
import type { Profile } from './profiles.ts';
import { lodged } from './stick.ts';

const nearest = (s: GameState, list: Enemy[]): Enemy | undefined =>
  list.reduce<Enemy | undefined>((best, e) =>
    !best || dist(s.alma.x, s.alma.y, e.x, e.y) < dist(s.alma.x, s.alma.y, best.x, best.y) ? e : best, undefined);

/** Le Prélat d'abord ; sinon, le dernier bouclier, ou la file qui aligne le plus de corps. */
const pickTarget = (s: GameState, t: Tuning, live: Enemy[], near: Enemy, boss: Enemy | undefined): Enemy => {
  let target = boss ?? near;
  const shield = boss ? undefined : nearest(s, live.filter((e) => e.shielded));
  if (shield && live.length <= 5) target = shield;
  if (target.shielded) return target;
  const a = s.alma;
  const angle = (e: Enemy): number => Math.atan2(e.y - a.y, e.x - a.x);
  let best = near;
  let count = -1;
  for (const e of live) {
    const to = angle(e);
    const n = live.filter((f) => Math.abs(angleDiff(angle(f), to)) < 0.12 && dist(a.x, a.y, f.x, f.y) < t.ball.range).length;
    if (n > count) { count = n; best = e; }
  }
  return best;
};

const wantsRecall = (s: GameState, t: Tuning, p: Profile, m: Memory, target: Enemy): boolean => {
  if (p.mode !== 'place' && p.mode !== 'stick') return true;
  const { notches } = previewRecall(s, t);
  const onTarget = notches[target.id] ?? 0;
  const total = Object.values(notches).reduce((a, b) => a + b, 0);
  const waited = s.clock + 1 - m.lastShot;
  const ready = target.shielded ? onTarget >= p.need : total >= p.total;
  const enough = target.shielded ? onTarget >= 2 : total >= 3;
  return ready || (waited > 110 && enough) || waited > 170;
};

export const play = (s: GameState, t: Tuning, p: Profile, m: Memory, live: Enemy[]): Input => {
  const a = s.alma;
  const near = nearest(s, live)!;
  const boss = live.find((e) => e.kind === 'prelate');
  const target = pickTarget(s, t, live, near, boss);
  const closed = target.shielded && target.open === 0;
  const d = dist(a.x, a.y, target.x, target.y);
  let aim = Math.atan2(target.y - a.y, target.x - a.x);
  if (closed && !p.through && p.mode !== 'none') {
    // Viser à côté du bouclier : les balles le longent et se plantent derrière.
    const off = Math.asin(Math.min(0.95, (target.radius + 26) / Math.max(d, target.radius + 27)));
    aim += m.side * (off + 0.05);
  }
  // Collé : on tire vers l'arrière, les balles reviendront à travers lui.
  if (p.mode === 'stick' && boss) aim = Math.atan2(a.y - boss.y, a.x - boss.x);
  // Sur le flanc, toute balle repasse par lui au retour : on peut viser la foule sans perdre un cran.
  const pest = p.flank && boss ? nearest(s, live.filter((e) => e !== boss)) : undefined;
  if (pest) aim = Math.atan2(pest.y - a.y, pest.x - a.x);
  aim += m.rng.gauss() * p.aimError;
  if (p.mode === 'none') aim = Math.atan2(near.y - a.y, near.x - a.x);

  const planted = s.balls.filter((b) => b.state === 'planted');
  const out = s.balls.filter((b) => b.state !== 'chamber').length;
  const chambers = s.balls.length - out;
  const room = p.single ? out === 0 : p.magazine ? out < p.magazine : true;
  const free = p.auto || (room && (p.spam || !s.salvo));
  const fire = free && chambers > 0 && d < t.ball.range + 100;

  const scene: Scene = { s, t, p, m, live, boss, target, closed, planted, out, chambers };
  const goal = goalOf(scene);
  let move = steer(scene, goal);
  let dash = goal.dash;
  if (p.reaction < Infinity) {
    const escape = dodge(s, t, p, m, move);
    move = escape.move;
    dash = escape.dash ?? dash;
  }

  const done = p.spam || p.single ? planted.length > 0
    : p.magazine ? out >= p.magazine && planted.length === out : planted.length === s.balls.length;
  const ready = (): boolean => (p.mode === 'stick' && boss
    ? lodged(scene, boss) || s.clock - m.lastShot > 170 : wantsRecall(s, t, p, m, target));
  const recall = done && !s.salvo && ready();
  // La ruée suit le déplacement : on ne la demande que prête, pour qu'elle ne parte pas plus tard.
  const jump = dash !== null && a.dash === 0 && a.dashCooldown <= 1;
  if (jump) move = dash!;
  return { moveX: move[0], moveY: move[1], aim, fire, dash: jump, recall: p.auto || recall, preview: false, shovel: false };
};
