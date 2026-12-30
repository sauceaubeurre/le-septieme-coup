// La ruée déjà partie ne condamne pas (GDD § 9). Au moment où l'on réagit à une annonce, si la ruée d'Alma ne
// peut plus servir et qu'aucune marche ne la sort de tout ce qui est annoncé, quand on vient de voir un coup,
// les annonces en cours attendent ensemble. La pelle n'est pas comptée, ni une ruée à venir, sauf contre l'onde.
import type { GameEvent } from '../events.ts';
import { clamp, TAU } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState } from '../types.ts';
import { extend, MAX_WAIT } from './cycle.ts';
import { pending } from './pending.ts';
import type { Pending } from './pending.ts';

type Way = readonly [number, number];
/** Rester, ou l'une de seize directions. */
const WAYS: readonly Way[] = [[0, 0], ...Array.from({ length: 16 }, (_, i): Way => [Math.cos((i * TAU) / 16), Math.sin((i * TAU) / 16)])];

/** Où Alma sera dans `k` pas : la fin de sa ruée d'abord, puis la marche, qui glisse le long des murs. */
const at = (s: GameState, t: Tuning, way: Way, k: number): [number, number] => {
  const a = s.alma;
  const m = t.alma.margin;
  const dashed = Math.min(k, a.dash);
  const stride = (t.alma.dashLength / t.alma.dashSteps) * dashed;
  const walked = (k - dashed) * t.alma.speed;
  const x = clamp(a.x + a.dashX * stride, m, t.arena.width - m);
  const y = clamp(a.y + a.dashY * stride, m, t.arena.height - m);
  return [clamp(x + way[0] * walked, m, t.arena.width - m), clamp(y + way[1] * walked, m, t.arena.height - m)];
};

/** Dans combien de pas la ruée sera de nouveau prête, avec deux pas pour appuyer. */
const ready = (s: GameState, t: Tuning): number =>
  s.alma.dash + (s.alma.dash > 0 ? t.alma.dashCooldown : s.alma.dashCooldown) + 2;

/** Sur ce chemin, le premier pas où ce coup retardé de `wait` pas la touche ; Infinity : jamais. Un pas de marge. */
const firstHit = (s: GameState, t: Tuning, way: Way, blow: Pending, wait: number): number => {
  const safe = Math.max(s.alma.invuln, s.alma.hurtInvuln);
  const last = blow.crossed ? Math.min(blow.to + wait, ready(s, t) - 1) : blow.to + wait;
  for (let k = Math.max(1, blow.from - 1 + wait); k <= last; k++) {
    if (k < safe) continue;
    const [x, y] = at(s, t, way, k);
    if (blow.hits(k - wait, x, y)) return k;
  }
  return Infinity;
};

/** Combien de pas les annonces doivent attendre pour qu'une marche reste ouverte : 0 le plus souvent. */
export const graceSteps = (s: GameState, t: Tuning, e: Enemy): number => {
  if (s.alma.dash === 0 && s.alma.dashCooldown === 0) return 0;
  const all = pending(s, t);
  if (!all.some((p) => p.owner === e.id)) return 0;
  const held = all.filter((p) => p.owner !== 0);
  // Chacun attend ce qu'il peut encore : au-delà d'une seconde par annonce, son coup part.
  const delayed = (p: Pending, wait: number): number => Math.min(wait, p.slack);
  // Ce qui est parti ne se retient plus : c'est avec cela qu'il faut composer.
  const paths = WAYS.map((way) => ({ way, doom: Math.min(...all.map((p) => (p.owner ? Infinity : firstHit(s, t, way, p, 0)))) }));
  const free = paths.filter((p) => p.doom === Infinity);
  for (let wait = 0; wait <= MAX_WAIT; wait++) {
    const behind = ({ way, doom }: (typeof paths)[number]): boolean => held.every((p) => firstHit(s, t, way, p, delayed(p, wait)) >= doom);
    // Un chemin libre suffit. Si un coup parti la prendra où qu'elle aille, rien d'annoncé ne doit passer devant lui,
    // quel que soit son chemin : la protection qu'il ouvre couvre la suite.
    if (free.length ? free.some(behind) : paths.every(behind)) return wait;
  }
  return 0;
};

/** Les annonces en cours attendent ensemble, encensoirs compris : l'écart entre les coups ne change pas. */
export const giveGrace = (s: GameState, t: Tuning, e: Enemy, ev: GameEvent[]): void => {
  const wait = graceSteps(s, t, e);
  if (!wait) return;
  const held = new Set(pending(s, t).map((p) => p.owner));
  for (const f of s.enemies) {
    if (f.phase !== 'tele' || !held.has(f.id)) continue;
    const given = extend(f, f.duration + wait, ev);
    if (f.attack === 'censer') for (const z of s.zones) z.hold += given;
  }
};
