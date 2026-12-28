// Comment se tient un ennemi : annonce (recul), frappe (avancée), étourdi, condamné.
import type { Enemy } from '../../core/index.ts';
import { VIEW } from '../projection.ts';
import type { FoeMemory } from '../world/types.ts';

/** x, y : les pieds, en px de vue. */
export interface Figure { e: Enemy; m: FoeMemory; x: number; y: number; time: number; alpha: number }

export const posture = (f: Figure) => {
  const { e, m, time } = f;
  const dead = e.hp <= 0;
  const tele = !dead && e.phase === 'tele';
  const act = !dead && e.phase === 'act';
  const progress = tele && e.duration > 0 ? Math.min(1, e.time / e.duration) : act ? 1 : 0;
  const cx = Math.cos(e.facing);
  const cy = Math.sin(e.facing);
  const walking = m.moving && e.phase === 'walk' && !dead;
  const bob = walking ? Math.abs(Math.sin(time * 8 + e.id * 1.7)) * 2.2 : 0;
  const push = tele ? -3.5 * progress : act ? 6 : 0;
  const tilt = dead ? (e.id % 2 ? 0.45 : -0.45)
    : e.stun > 0 ? Math.sin(time * 17 + e.id) * 0.15
    : tele ? -cx * 0.16 * progress
    : act ? cx * 0.2
    : walking ? Math.sin(time * 8 + e.id * 1.7) * 0.05 : 0;
  return {
    dead, tele, act, progress, cx, cy, tilt,
    away: cy < -0.35,
    x: f.x + cx * push,
    y: f.y + cy * push * VIEW.squash - bob,
  };
};
export type Posture = ReturnType<typeof posture>;

/** Point à `height` px au-dessus des pieds d'un corps penché. */
export const up = (s: Posture, height: number): [number, number] =>
  [s.x + Math.sin(s.tilt) * height, s.y - Math.cos(s.tilt) * height];

/** Hauteur de la lanterne (ou du heaume) au-dessus des pieds. */
export const HEAD: Record<Enemy['kind'], number> = { penitent: 48, shield: 53, duelist: 49, ringer: 48, thurifer: 48, prelate: 112 };
