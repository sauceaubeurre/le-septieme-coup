// L'escorte du Prélat : sa place, à côté de lui, du côté d'Alma.
import { dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState, Point } from '../types.ts';

/** Au-delà, l'escorte revient à sa place au lieu de courir après Alma. */
const LEASH = 120;

export const escortSlot = (s: GameState, e: Enemy, t: Tuning): Point | null => {
  if (!e.guard) return null;
  const boss = s.enemies.find((f) => f.id === e.guard && f.hp > 0);
  if (!boss || dist(e.x, e.y, s.alma.x, s.alma.y) <= LEASH) return null;
  const to = Math.atan2(s.alma.y - boss.y, s.alma.x - boss.x);
  const angle = to + (e.id % 2 ? 1.2 : -1.2);
  return { x: boss.x + Math.cos(angle) * t.boss.escortRange, y: boss.y + Math.sin(angle) * t.boss.escortRange };
};
