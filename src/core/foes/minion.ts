// Pénitent, pénitent blindé et duelliste : marcher, annoncer, frapper, souffler.
import { blow } from '../blow.ts';
import type { GameEvent } from '../events.ts';
import { angleDiff, clamp, dist } from '../math.ts';
import { rand } from '../rng.ts';
import type { Tuning } from '../tuning.ts';
import type { MinionSpec } from '../tuning-foes.ts';
import type { Enemy, GameState, Point } from '../types.ts';
import { announce, attackCycle, mayAttack } from './cycle.ts';
import { escortSlot } from './escort.ts';
import { giveGrace } from './grace.ts';
import { ahead } from './predict.ts';
import { threatens } from './threat.ts';

const engage = (s: GameState, e: Enemy, spec: MinionSpec, d: number, t: Tuning, ev: GameEvent[]): void => {
  const attack = e.kind === 'duelist' ? 'rush' : 'thrust';
  if (attack === 'rush') {
    const p = ahead(s, t, t.rush.lead + d * t.rush.leadPerPx);
    e.facing = Math.atan2(p.y - e.y, p.x - e.x);
  }
  announce(e, attack, spec.tele, ev);
};

const walk = (s: GameState, e: Enemy, spec: MinionSpec, t: Tuning, ev: GameEvent[]): void => {
  const d = dist(e.x, e.y, s.alma.x, s.alma.y);
  const to = Math.atan2(s.alma.y - e.y, s.alma.x - e.x);
  e.facing += clamp(angleDiff(to, e.facing), -spec.turn, spec.turn);
  // Une escorte reste près de son maître tant qu'Alma n'est pas à sa portée.
  const slot = escortSlot(s, e, t);
  const goal: Point = slot ?? s.alma;
  const far = dist(e.x, e.y, goal.x, goal.y);
  if (far > (slot ? 6 : spec.stopAt)) {
    e.x += ((goal.x - e.x) / far) * spec.speed;
    e.y += ((goal.y - e.y) / far) * spec.speed;
  }
  e.rest--;
  const inRange = d <= spec.attackFrom && Math.abs(angleDiff(to, e.facing)) < spec.halfArc;
  if (e.rest <= 0 && inRange && mayAttack(s, t)) engage(s, e, spec, d, t, ev);
};

export const updateMinion = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  if (e.kind === 'prelate') return;
  const spec = t.minions[e.kind];
  e.time++;
  if (e.phase === 'walk') return walk(s, e, spec, t, ev);
  if (e.phase === 'tele' && e.time === t.recheck) giveGrace(s, t, e, ev);
  attackCycle(e, spec, ev, {
    during: () => {
      if (e.attack !== 'rush') {
        blow(s, t, ev, (x, y) => threatens(e, x, y, 0, t));
        return;
      }
      e.x += Math.cos(e.facing) * t.rush.speed;
      e.y += Math.sin(e.facing) * t.rush.speed;
      blow(s, t, ev, (x, y) => dist(e.x, e.y, x, y) < t.rush.hit);
    },
    rest: () => spec.rest + rand(s) * spec.restJitter,
  });
};
