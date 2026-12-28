// Le choix et l'annonce d'une attaque du Prélat.
import type { GameEvent } from '../events.ts';
import { clamp, dist } from '../math.ts';
import { rand } from '../rng.ts';
import type { Tuning } from '../tuning.ts';
import type { Attack, Enemy, GameState } from '../types.ts';
import { burstAngles } from './burst.ts';
import { announce } from './cycle.ts';
import { exitDistance } from './exit.ts';
import { ahead } from './predict.ts';
import { threatens } from './threat.ts';

const pick = (s: GameState, e: Enemy, d: number, t: Tuning): Attack => {
  const p = t.boss;
  const roll = rand(s);
  if (e.behind > p.behindSteps) return 'spin';
  if (e.forced) return 'charge';
  // Au dernier tiers, le balayage est couronné de braises.
  const close: Attack = e.stage === 3 && p.burst > 0 ? 'burst' : 'sweep';
  const main: Attack = d > p.nearRange ? 'charge' : close;
  const attack: Attack = roll < p.meleeChance ? main : 'wave';
  return d > p.censerFrom && rand(s) < p.censerChance ? 'censer' : attack;
};

/** Où la ruée en cours la pose, murs compris. */
const landing = (s: GameState, t: Tuning): { x: number; y: number } => {
  const a = s.alma;
  const left = (t.alma.dashLength / t.alma.dashSteps) * a.dash;
  const m = t.alma.margin;
  return { x: clamp(a.x + a.dashX * left, m, t.arena.width - m), y: clamp(a.y + a.dashY * left, m, t.arena.height - m) };
};

/** L'élan de la volte : le temps de réagir, puis de sortir à pied de là où sa ruée la pose. */
export const spinWindup = (s: GameState, e: Enemy, t: Tuning): number => {
  const at = landing(s, t);
  const out = exitDistance(at.x, at.y, e.x, e.y, t.boss.spinRange + t.alma.radius, t);
  const walk = Math.ceil(out / t.alma.speed);
  return Math.max(t.boss.tele.spin, Math.max(t.recheck, e.time + s.alma.dash) + walk);
};

/** Sa ruée déjà partie, le balayage attend qu'on ait pu en sortir à pied. */
export const sweepWindup = (s: GameState, e: Enemy, t: Tuning): number => {
  const a = s.alma;
  const at = landing(s, t);
  if ((a.dash === 0 && a.dashCooldown === 0) || !threatens(e, at.x, at.y, 0, t)) return 0;
  const out = exitDistance(at.x, at.y, e.x, e.y, t.boss.sweepRange + t.alma.radius, t);
  return e.time + a.dash + Math.ceil(out / t.alma.speed);
};

/** La charge vise là où l'on va. */
const aimCharge = (s: GameState, e: Enemy, d: number, t: Tuning): void => {
  const goal = ahead(s, t, t.boss.charge.lead + d * t.boss.charge.leadPerPx);
  e.facing = Math.atan2(goal.y - e.y, goal.x - e.x);
  e.run = 0;
};

/** Des braises partent du bord de l'armure, en rond, la première droit sur Alma : la pelle peut les lui renvoyer. */
export const spit = (s: GameState, e: Enemy, t: Tuning): void => {
  for (const angle of burstAngles(e, s.alma, t.boss.burst)) {
    const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
    s.embers.push({
      id: s.nextId++, x: e.x + ux * e.radius, y: e.y + uy * e.radius,
      vx: ux * t.boss.burstSpeed, vy: uy * t.boss.burstSpeed, time: 0, returned: false,
    });
  }
};

/** Les charges enchaînées revisent, avec leur propre annonce. */
export const chargeAgain = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  aimCharge(s, e, dist(e.x, e.y, s.alma.x, s.alma.y), t);
  announce(e, 'charge', t.boss.tele.chain, ev);
};

export const announcePrelate = (s: GameState, e: Enemy, d: number, t: Tuning, ev: GameEvent[]): void => {
  const p = t.boss;
  const attack = pick(s, e, d, t);
  let steps = attack === 'burst' ? p.tele.sweep
    : attack === 'sweep' || attack === 'charge' || attack === 'wave' || attack === 'censer' ? p.tele[attack] : p.tele.spin;
  e.time = 0;
  e.run = 0;
  if (attack === 'spin') steps = spinWindup(s, e, t);
  if (attack === 'charge') {
    aimCharge(s, e, d, t);
    // Deux charges à la deuxième phase, trois à la dernière.
    e.chain = e.stage - 1;
    e.forced = false;
  }
  if (attack === 'censer') {
    for (const lead of p.censer.leads) s.zones.push({ ...ahead(s, t, lead), r: p.censer.radius, time: 0, delay: p.tele.censer, hold: 0 });
  }
  announce(e, attack, steps, ev);
};
