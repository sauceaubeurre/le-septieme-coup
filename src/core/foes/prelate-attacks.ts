// Le choix et l'annonce d'une attaque du Prélat.
import type { GameEvent } from '../events.ts';
import { rand } from '../rng.ts';
import type { Tuning } from '../tuning.ts';
import type { Attack, Enemy, GameState } from '../types.ts';
import { ahead } from './predict.ts';

const pick = (s: GameState, e: Enemy, d: number, t: Tuning): Attack => {
  const p = t.boss;
  const roll = rand(s);
  if (e.behind > p.behindSteps) return 'spin';
  const main: Attack = d > p.nearRange ? 'charge' : 'sweep';
  const attack: Attack = roll < p.meleeChance ? main : 'wave';
  return d > p.censerFrom && rand(s) < p.censerChance ? 'censer' : attack;
};

export const announcePrelate = (s: GameState, e: Enemy, d: number, t: Tuning, ev: GameEvent[]): void => {
  const p = t.boss;
  const attack = pick(s, e, d, t);
  e.attack = attack;
  e.phase = 'tele';
  e.time = 0;
  e.run = 0;
  e.duration = attack === 'rush' || attack === 'thrust' ? p.tele.sweep : p.tele[attack];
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
