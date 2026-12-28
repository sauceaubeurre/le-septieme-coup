// Le Prélat de fer : il pivote lentement, ne s'étourdit jamais, et vise là où l'on va.
import { blow } from '../blow.ts';
import type { GameEvent } from '../events.ts';
import { angleDiff, clamp, dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState } from '../types.ts';
import { updateStage } from './phases.ts';
import { announce } from './cycle.ts';
import { announcePrelate, chargeAgain, spinWindup, spit } from './prelate-attacks.ts';
import { threatens } from './threat.ts';

/** Vrai si la charge va dans un mur ; en le longeant, elle continue. */
const into = (pos: number, dir: number, size: number, margin: number): boolean =>
  (pos < margin && dir < -0.5) || (pos > size - margin && dir > 0.5);

const rest = (e: Enemy, duration: number): void => {
  e.phase = 'rec';
  e.time = 0;
  e.duration = duration;
};

const charge = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const p = t.boss;
  e.x += Math.cos(e.facing) * p.charge.speed;
  e.y += Math.sin(e.facing) * p.charge.speed;
  e.run += p.charge.speed;
  blow(s, t, ev, (x, y) => dist(e.x, e.y, x, y) < p.charge.hit);
  const m = p.charge.wall;
  const wall = into(e.x, Math.cos(e.facing), t.arena.width, m) || into(e.y, Math.sin(e.facing), t.arena.height, m);
  if (!wall && e.run <= p.charge.max) return;
  // Un mur assomme et rompt la série ; sinon, la suivante s'annonce aussitôt.
  if (!wall && e.chain > 0) {
    e.chain--;
    chargeAgain(s, e, t, ev);
    return;
  }
  e.chain = 0;
  // Au dernier tiers, chaque série finie fait cracher la corolle : annoncé, et il reste planté là.
  if (e.stage === 3 && p.burst > 0) return announce(e, 'burst', wall ? p.charge.stunned : p.burstTele, ev);
  rest(e, wall ? p.charge.stunned : p.recover);
};

const act = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  if (e.attack === 'charge') return charge(s, e, t, ev);
  if (e.attack === 'burst') {
    spit(s, e, t);
    Object.assign(e, { phase: 'walk', time: 0, rest: t.boss.rest });
    return;
  }
  if (e.attack === 'sweep' || e.attack === 'spin') blow(s, t, ev, (x, y) => threatens(e, x, y, 0, t));
  if (e.time >= t.boss.strike) rest(e, t.boss.recover);
};

/** Dans son dos, ou sous son armure : un pas de côté, collé à lui, ne remet pas le compte à zéro. */
const count = (e: Enemy, d: number, to: number, t: Tuning): void => {
  const p = t.boss;
  const clinging = d < p.radius || (Math.abs(angleDiff(to, e.facing)) >= p.behindArc && d < p.behindRange);
  // En sortir ne l'efface pas : le compte redescend peu à peu (arbitrage du PDG).
  e.behind = clinging ? e.behind + 1 : Math.max(0, e.behind - p.behindDecay);
};

export const updatePrelate = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const p = t.boss;
  updateStage(s, e, t, ev);
  e.share = s.enemies.some((f) => f.guard === e.id && f.hp > 0) ? p.guardShare : 1;
  const d = dist(e.x, e.y, s.alma.x, s.alma.y);
  const to = Math.atan2(s.alma.y - e.y, s.alma.x - e.x);
  e.time++;
  count(e, d, to, t);

  if (e.phase === 'walk') {
    e.facing += clamp(angleDiff(to, e.facing), -p.turn, p.turn);
    if (d > p.stopAt) {
      e.x += ((s.alma.x - e.x) / d) * p.speed;
      e.y += ((s.alma.y - e.y) / d) * p.speed;
    }
    e.rest -= d > p.farFrom ? p.rest / p.restFar : 1;
    if (e.behind > p.behindSteps || e.rest <= 0) announcePrelate(s, e, d, t, ev);
  } else if (e.phase === 'tele') {
    // Une ruée partie avant d'avoir vu l'annonce ne condamne pas : la volte se recale une fois, à la réaction.
    if (e.attack === 'spin' && e.time === p.spinReaction) e.duration = Math.max(e.duration, spinWindup(s, e, t));
    if (e.time < e.duration) return;
    e.phase = 'act';
    e.time = 0;
    if (e.attack === 'wave') s.rings.push({ x: e.x, y: e.y, r: p.radius });
    // La volte vide le compte.
    if (e.attack === 'spin') e.behind = 0;
    ev.push({ type: 'strike', enemy: e.id, attack: e.attack, x: e.x, y: e.y });
  } else if (e.phase === 'act') act(s, e, t, ev);
  else if (e.time >= e.duration) {
    e.phase = 'walk';
    e.time = 0;
    e.rest = p.rest;
  }
};
