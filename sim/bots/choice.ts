// Deux choix du robot : qui viser, et quand rappeler (le plomb que l'encens éteint ne vaut plus qu'on l'attende).
import { angleDiff, dist, previewRecall } from '../../src/core/index.ts';
import { hotCount, lethal } from './lead.ts';
import type { Enemy, GameState, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

export const nearest = (s: GameState, list: Enemy[]): Enemy | undefined =>
  list.reduce<Enemy | undefined>((best, e) =>
    !best || dist(s.alma.x, s.alma.y, e.x, e.y) < dist(s.alma.x, s.alma.y, best.x, best.y) ? e : best, undefined);

/**
 * Ses proies d'abord (escorte, Sonneur, Thuriféraire) si elles sont à portée ; sinon le Prélat,
 * le dernier bouclier, ou la file qui aligne le plus de corps.
 */
export const pickTarget = (s: GameState, t: Tuning, p: Profile, live: Enemy[], near: Enemy, boss?: Enemy): Enemy => {
  const a = s.alma;
  for (const kind of p.prey) {
    const prey = nearest(s, live.filter((e) => (kind === 'guard' ? e.guard !== 0 : e.kind === kind)));
    const d = prey ? dist(a.x, a.y, prey.x, prey.y) : Infinity;
    const nearer = !p.preyNearer || !boss || d < dist(a.x, a.y, boss.x, boss.y);
    if (prey && d < t.ball.range - 30 && nearer) return prey;
  }
  let target = boss ?? near;
  const shield = boss ? undefined : nearest(s, live.filter((e) => e.shielded));
  if (shield && live.length <= 5) target = shield;
  if (target.shielded) return target;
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

/** Vrai si l'encens a éteint la moitié au moins du plomb planté : autant le reprendre tout de suite. */
const smothered = (s: GameState): boolean => {
  const planted = s.balls.filter((b) => b.state === 'planted');
  return planted.length > 0 && planted.filter((b) => b.doused).length * 2 >= planted.length;
};

export const wantsRecall = (s: GameState, t: Tuning, p: Profile, m: Memory, target: Enemy): boolean => {
  if (p.mode !== 'place' && p.mode !== 'stick' && p.mode !== 'wall') return true;
  const waited = s.clock + 1 - m.lastShot;
  if (p.reheat && waited > p.reaction + 10 && smothered(s)) return true;
  const preview = previewRecall(s, t);
  const { notches } = preview;
  // Un garde que la salve tue ne vaut pas qu'on attende ses crans.
  if (target.guard !== 0 && lethal(preview, target)) return true;
  const onTarget = notches[target.id] ?? 0;
  const total = Object.values(notches).reduce((a, b) => a + b, 0);
  // Qui sait qu'une balle éteinte ne donne plus de cran n'en attend pas plus que le plomb restant.
  const most = p.reheat ? Math.max(1, hotCount(s)) : Infinity;
  const ready = target.shielded ? onTarget >= Math.min(p.need, most) : total >= Math.min(p.total, most);
  const enough = target.shielded ? onTarget >= Math.min(2, most) : total >= Math.min(3, most);
  return ready || (waited > 110 && enough) || waited > 170;
};
