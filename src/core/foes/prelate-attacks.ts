// Le choix et l'annonce d'une attaque du Prélat.
import type { GameEvent } from '../events.ts';
import { clamp } from '../math.ts';
import { rand } from '../rng.ts';
import type { Tuning } from '../tuning.ts';
import type { Attack, Enemy, GameState } from '../types.ts';
import { exitDistance } from './exit.ts';
import { ahead } from './predict.ts';

const pick = (s: GameState, e: Enemy, d: number, t: Tuning): Attack => {
  const p = t.boss;
  const roll = rand(s);
  if (e.behind > p.behindSteps) return 'spin';
  const main: Attack = d > p.nearRange ? 'charge' : 'sweep';
  const attack: Attack = roll < p.meleeChance ? main : 'wave';
  return d > p.censerFrom && rand(s) < p.censerChance ? 'censer' : attack;
};

/** L'élan de la volte : le temps de réagir, puis de sortir à pied de là où sa ruée la pose, murs compris. */
export const spinWindup = (s: GameState, e: Enemy, t: Tuning): number => {
  const a = s.alma;
  const left = (t.alma.dashLength / t.alma.dashSteps) * a.dash;
  const m = t.alma.margin;
  const x = clamp(a.x + a.dashX * left, m, t.arena.width - m);
  const y = clamp(a.y + a.dashY * left, m, t.arena.height - m);
  const out = exitDistance(x, y, e.x, e.y, t.boss.spinRange + t.alma.radius, t);
  const walk = Math.ceil(out / t.alma.speed);
  return Math.max(t.boss.tele.spin, Math.max(t.boss.spinReaction, e.time + a.dash) + walk);
};

export const announcePrelate = (s: GameState, e: Enemy, d: number, t: Tuning, ev: GameEvent[]): void => {
  const p = t.boss;
  const attack = pick(s, e, d, t);
  e.attack = attack;
  e.phase = 'tele';
  e.time = 0;
  e.run = 0;
  e.duration = attack === 'rush' || attack === 'thrust' ? p.tele.sweep : p.tele[attack];
  if (attack === 'spin') e.duration = spinWindup(s, e, t);
  if (attack === 'charge') {
    const goal = ahead(s, t, p.charge.lead + d * p.charge.leadPerPx);
    e.facing = Math.atan2(goal.y - e.y, goal.x - e.x);
  }
  if (attack === 'censer') {
    for (const steps of p.censer.leads) {
      s.zones.push({ ...ahead(s, t, steps), r: p.censer.radius, time: 0, delay: p.tele.censer });
    }
  }
  ev.push({ type: 'telegraph', enemy: e.id, attack, steps: e.duration, x: e.x, y: e.y });
};
