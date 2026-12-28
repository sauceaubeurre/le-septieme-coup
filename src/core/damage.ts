import type { GameEvent } from './events.ts';
import type { Tuning } from './tuning.ts';
import type { Enemy, GameState } from './types.ts';

/** Les tombes récentes que le Sonneur peut rouvrir. */
const GRAVES = 9;

export const damageEnemy = (s: GameState, e: Enemy, amount: number, ev: GameEvent[]): void => {
  const alive = e.hp > 0;
  // Gardé par son escorte, le Prélat n'encaisse qu'une part.
  e.hp -= e.share < 1 ? Math.max(1, Math.round(amount * e.share)) : amount;
  if (!alive || e.hp > 0) return;
  if (e.kind === 'prelate') s.bossDown = true;
  if (e.kind === 'penitent') s.graves = [...s.graves, { x: e.x, y: e.y }].slice(-GRAVES);
  ev.push({ type: 'kill', enemy: e.id, kind: e.kind, x: e.x, y: e.y });
};

export const hurtAlma = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  // Alma et le boss qui tombent au même pas : victoire.
  if (s.bossDown || s.status !== 'play' || a.invuln > 0 || a.hurtInvuln > 0) return;
  a.hp--;
  a.hurtInvuln = t.alma.hurtInvuln;
  ev.push({ type: 'hurt', hp: a.hp, x: a.x, y: a.y });
  if (a.hp > 0) return;
  s.status = 'lost';
  ev.push({ type: 'lost' });
};
