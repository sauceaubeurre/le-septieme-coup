// Tout ce qui est annoncé, déjà en train de frapper ou en vol : où, et dans combien de pas.
import { clamp, dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState } from '../types.ts';
import { slack } from './cycle.ts';
import { threatens } from './threat.ts';

export interface Pending {
  /** Le numéro de celui qui peut encore retenir son coup ; 0 : il est parti, plus rien ne le retarde. */
  owner: number;
  /** Pas d'attente que son auteur peut encore accorder. */
  slack: number;
  /** Premier et dernier pas, comptés depuis maintenant, où le coup peut blesser. */
  from: number; to: number;
  /** Vrai si le coup porte en (x, y) au pas `k`. */
  hits: (k: number, x: number, y: number) => boolean;
  /** L'onde va plus vite qu'Alma : on ne la distance pas, on la traverse d'une ruée. */
  crossed?: true;
}

/** Le duelliste et la charge avancent en frappant : leur centre, `n` pas de course plus loin. */
const runner = (e: Enemy, speed: number, reach: number, side: number, first: number, t: Tuning): Pending['hits'] =>
  (k, x, y) => {
    const n = k - first + 1;
    const rx = clamp(e.x + Math.cos(e.facing) * speed * n, side, t.arena.width - side);
    const ry = clamp(e.y + Math.sin(e.facing) * speed * n, 20, t.arena.height - 20);
    return dist(rx, ry, x, y) < reach;
  };

/** L'onde de cloche : un anneau qui grandit, `first` étant le premier pas où il bouge. */
const ring = (owner: number, slack: number, x: number, y: number, r: number, first: number, t: Tuning): Pending => {
  const { speed, max, half } = t.boss.ring;
  return {
    owner, slack, from: first, to: first + Math.ceil((max - r) / speed), crossed: true,
    hits: (k, px, py) => Math.abs(dist(px, py, x, y) - (r + speed * (k - first + 1))) <= half + t.alma.radius,
  };
};

const strikeOf = (e: Enemy, from: number, t: Tuning): Pending | null => {
  const acting = e.phase === 'act';
  // Un coup déjà parti ne se retient plus.
  const owner = acting ? 0 : e.id;
  const more = acting ? 0 : slack(e);
  const lasts = (steps: number): number => from + (acting ? steps - e.time : steps) - 1;
  if (e.attack === 'rush') {
    return { owner, slack: more, from, to: lasts(t.minions.duelist.strike), hits: runner(e, t.rush.speed, t.rush.hit, 20, from, t) };
  }
  if (e.attack === 'charge') {
    const { speed, hit, wall, max } = t.boss.charge;
    const left = Math.ceil((max - (acting ? e.run : 0)) / speed) + 1;
    return { owner, slack: more, from, to: from + left - 1, hits: runner(e, speed, hit, wall, from, t) };
  }
  // La braise naît au bord de l'encensoir et peut toucher aussitôt : collée à lui, on est menacée.
  if (e.attack === 'ember') {
    if (acting) return null;
    const near = e.radius + t.thurifer.radius + t.alma.radius + t.thurifer.speed;
    return { owner: e.id, slack: more, from: from - 1, to: from, hits: (_, x, y) => dist(e.x, e.y, x, y) <= near };
  }
  // L'anneau part au pas même où l'annonce finit, un pas avant les autres coups.
  if (e.attack === 'wave') return acting ? null : ring(e.id, more, e.x, e.y, e.radius, from - 1, t);
  if (e.attack !== 'thrust' && e.attack !== 'sweep' && e.attack !== 'burst' && e.attack !== 'spin') return null;
  const steps = e.kind === 'prelate' ? t.boss.strike : t.minions[e.kind].strike;
  return { owner, slack: more, from, to: lasts(steps), hits: (_, x, y) => threatens(e, x, y, 0, t) };
};

export const pending = (s: GameState, t: Tuning): Pending[] => {
  const list: Pending[] = [];
  for (const e of s.enemies) {
    if (e.hp <= 0 || (e.phase !== 'tele' && e.phase !== 'act')) continue;
    const blow = strikeOf(e, e.phase === 'act' ? 1 : e.duration - e.time + 1, t);
    if (blow) list.push(blow);
  }
  // Les encensoirs restent au Prélat le temps qu'il les annonce.
  const censer = s.enemies.find((e) => e.kind === 'prelate' && e.attack === 'censer' && e.phase === 'tele');
  const [censing, room] = censer ? [censer.id, slack(censer)] : [0, 0];
  for (const z of s.zones) {
    const at = z.delay - z.time - 1 + z.hold;
    list.push({ owner: censing, slack: room, from: at, to: at + 1, hits: (_, x, y) => dist(x, y, z.x, z.y) <= z.r + t.alma.radius });
  }
  // Ce qui vole déjà avancera encore une fois pendant ce pas : d'où le `k + 1`.
  for (const g of s.rings) list.push(ring(0, 0, g.x, g.y, g.r, 0, t));
  const reach = t.thurifer.radius + t.alma.radius;
  for (const m of s.embers) {
    if (m.returned) continue;
    const to = t.thurifer.life - m.time;
    list.push({ owner: 0, slack: 0, from: 1, to, hits: (k, x, y) => dist(x, y, m.x + m.vx * (k + 1), m.y + m.vy * (k + 1)) <= reach });
  }
  return list;
};
