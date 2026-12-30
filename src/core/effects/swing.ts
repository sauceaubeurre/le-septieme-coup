// Le coup de pelle : un arc devant Alma qui frappe, repousse et renvoie les tirs.
import { damageEnemy } from '../damage.ts';
import type { GameEvent } from '../events.ts';
import { interrupt } from '../foes/interrupt.ts';
import { sideOf } from '../hit.ts';
import { angleDiff, dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState, Point, Swinging } from '../types.ts';
import type { Effect } from './cards.ts';

type Swing = Extract<Effect, { kind: 'swing' }>;

/** Le recul s'étale sur quelques pas, pour se voir. */
const PUSH_STEPS = 8;

/** Un petit se laisse projeter, un gros bouge à peine, un boss ne bouge que de lui-même. */
const weight = (e: Enemy): number => (e.kind === 'prelate' ? 0 : e.kind === 'shield' ? 0.25 : 1);

const inArc = (s: GameState, at: Point, radius: number, fx: Swing, aim: number, t: Tuning): boolean => {
  const a = s.alma;
  const d = dist(a.x, a.y, at.x, at.y);
  if (d > fx.range + radius) return false;
  return d <= radius + t.alma.radius || Math.abs(angleDiff(Math.atan2(at.y - a.y, at.x - a.x), aim)) <= fx.arc / 2;
};

const strike = (s: GameState, e: Enemy, fx: Swing, t: Tuning, ev: GameEvent[]): void => {
  const side = sideOf(e, s.alma.x, s.alma.y, t);
  const face = side === 'front' ? t.shield.front : side === 'back' ? t.shield.back : 1;
  const damage = Math.max(1, Math.round(t.B * fx.damage * face * (e.open > 0 ? t.seven.openFactor : 1) * t.boost));
  damageEnemy(s, e, damage, ev);
  ev.push({ type: 'shove', enemy: e.id, damage, x: e.x, y: e.y });
  const share = weight(e);
  if (share === 0) return;
  const d = dist(s.alma.x, s.alma.y, e.x, e.y) || 1;
  e.pushX = ((e.x - s.alma.x) / d) * ((fx.push * share) / PUSH_STEPS);
  e.pushY = ((e.y - s.alma.y) / d) * ((fx.push * share) / PUSH_STEPS);
  e.pushed = PUSH_STEPS;
  if (share < 1) return;
  e.stun = Math.max(e.stun, fx.stun);
  interrupt(e, t);
};

/** Un pas du geste : une seule frappe par cible, un seul renvoi par braise. */
const sweep = (s: GameState, fx: Swing, sw: Swinging, t: Tuning, ev: GameEvent[]): void => {
  for (const e of s.enemies) {
    if (e.hp <= 0 || sw.hit.includes(e.id) || !inArc(s, e, e.radius, fx, sw.aim, t)) continue;
    sw.hit.push(e.id);
    strike(s, e, fx, t, ev);
  }
  // Les tirs repartent dans la direction visée, plus vite, et ne blessent plus qu'eux.
  for (const m of s.embers) {
    if (m.returned || !inArc(s, m, t.thurifer.radius, fx, sw.aim, t)) continue;
    m.returned = true;
    m.vx = Math.cos(sw.aim) * t.thurifer.back;
    m.vy = Math.sin(sw.aim) * t.thurifer.back;
    m.time = 0;
    ev.push({ type: 'reflect', ember: m.id, x: m.x, y: m.y });
  }
};

export const swing = (s: GameState, card: string, fx: Swing, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  ev.push({ type: 'swing', angle: a.aim, x: a.x, y: a.y });
  const sw: Swinging = { card, aim: a.aim, left: fx.active - 1, hit: [] };
  sweep(s, fx, sw, t, ev);
  s.swinging = sw.left > 0 ? sw : null;
};

/** Les pas suivants d'un geste encore actif : il suit Alma, sa visée reste celle de l'appui. */
export const holdSwing = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const sw = s.swinging;
  if (!sw) return;
  const fx = t.cards.find((c) => c.id === sw.card)?.effect;
  if (fx?.kind === 'swing') sweep(s, fx, sw, t, ev);
  sw.left--;
  if (sw.left <= 0 || fx?.kind !== 'swing') s.swinging = null;
};
