// Pénitent, pénitent blindé et duelliste : marcher, annoncer, frapper, souffler.
import { hurtAlma } from '../damage.ts';
import type { GameEvent } from '../events.ts';
import { angleDiff, clamp, dist } from '../math.ts';
import { rand } from '../rng.ts';
import type { Tuning } from '../tuning.ts';
import type { MinionSpec } from '../tuning-foes.ts';
import type { Enemy, GameState } from '../types.ts';
import { ahead } from './predict.ts';
import { threatens } from './threat.ts';

const announce = (s: GameState, e: Enemy, spec: MinionSpec, d: number, t: Tuning, ev: GameEvent[]): void => {
  e.attack = e.kind === 'duelist' ? 'rush' : 'thrust';
  if (e.attack === 'rush') {
    const p = ahead(s, t, t.rush.lead + d * t.rush.leadPerPx);
    e.facing = Math.atan2(p.y - e.y, p.x - e.x);
  }
  e.phase = 'tele';
  e.time = 0;
  e.duration = spec.tele;
  ev.push({ type: 'telegraph', enemy: e.id, attack: e.attack, steps: spec.tele, x: e.x, y: e.y });
};

const walk = (s: GameState, e: Enemy, spec: MinionSpec, t: Tuning, ev: GameEvent[]): void => {
  const d = dist(e.x, e.y, s.alma.x, s.alma.y);
  const to = Math.atan2(s.alma.y - e.y, s.alma.x - e.x);
  e.facing += clamp(angleDiff(to, e.facing), -spec.turn, spec.turn);
  if (d > spec.stopAt) {
    e.x += ((s.alma.x - e.x) / d) * spec.speed;
    e.y += ((s.alma.y - e.y) / d) * spec.speed;
  }
  e.rest--;
  if (e.rest <= 0 && d <= spec.attackFrom && Math.abs(angleDiff(to, e.facing)) < spec.halfArc) announce(s, e, spec, d, t, ev);
};

export const updateMinion = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  if (e.kind === 'prelate') return;
  const spec = t.minions[e.kind];
  e.time++;
  if (e.phase === 'walk') walk(s, e, spec, t, ev);
  else if (e.phase === 'tele') {
    if (e.time < e.duration) return;
    e.phase = 'act';
    e.time = 0;
    ev.push({ type: 'strike', enemy: e.id, attack: e.attack, x: e.x, y: e.y });
  } else if (e.phase === 'act') {
    if (e.attack === 'rush') {
      e.x += Math.cos(e.facing) * t.rush.speed;
      e.y += Math.sin(e.facing) * t.rush.speed;
      if (dist(e.x, e.y, s.alma.x, s.alma.y) < t.rush.hit) hurtAlma(s, t, ev);
    } else if (threatens(e, s.alma.x, s.alma.y, 0, t)) hurtAlma(s, t, ev);
    if (e.time < spec.strike) return;
    e.phase = 'rec';
    e.time = 0;
    e.duration = spec.recover;
  } else if (e.time >= e.duration) {
    e.phase = 'walk';
    e.time = 0;
    e.rest = spec.rest + rand(s) * spec.restJitter;
  }
};
