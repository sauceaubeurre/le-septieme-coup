// Comment se tient un ennemi : annonce (recul), frappe (avancée), étourdi, condamné, relevé du sol.
import type { Enemy } from '../../core/index.ts';
import { VIEW } from '../projection.ts';
import type { FoeMemory } from '../world/types.ts';

/** x, y : les pieds, en px de vue. `rise` : 0 à 1 pendant qu'un mort sort de terre, 1 sinon. */
export interface Figure { e: Enemy; m: FoeMemory; x: number; y: number; time: number; alpha: number; rise: number }

export const posture = (f: Figure) => {
  const { e, m, time, rise } = f;
  const dead = e.hp <= 0;
  const tele = !dead && e.phase === 'tele';
  const act = !dead && e.phase === 'act';
  const progress = tele ? (m.tele?.shown ?? 0) : act ? 1 : 0;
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
    /** La cloche n'est pas un danger : ni vert-de-gris, ni rayons. */
    danger: (tele || act) && e.attack !== 'toll',
    /** Hauteur sortie de terre, avec un petit ressaut à l'arrivée. */
    grow: rise >= 1 ? 1 : Math.max(0.12, rise * rise * (3 - 2 * rise) * (1 + 0.14 * Math.sin(rise * Math.PI))),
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
