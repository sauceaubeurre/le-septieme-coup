// Les routines aveugles du flanc : un poste fixe, ou une boucle refaite à l'identique. Elles ne lisent ni
// le regard du Prélat ni ses annonces ; elles tirent et rappellent comme le profil de leur niveau.
import { TAU } from '../../src/core/index.ts';
import type { Goal, Scene } from './move.ts';

export type Routine =
  | { kind: 'post'; x: number; y: number }
  /** Un aller-retour vertical entre le haut et le bas de l'arène, `period` pas l'aller et le retour. */
  | { kind: 'shuttle'; x: number; period: number }
  /** Une boucle de `period` pas, autour du Prélat (105 px) ou du centre de l'arène (220 px, sauf `radius`). */
  | { kind: 'loop'; around: 'boss' | 'arena'; period: number; radius?: number };

export const routine = ({ s, t, p, boss }: Scene): Goal | null => {
  const r = p.routine;
  if (!r || !boss) return null;
  if (r.kind === 'post') return { x: r.x, y: r.y, dash: null };
  if (r.kind === 'shuttle') {
    const k = (s.clock % r.period) / r.period;
    return { x: r.x, y: 80 + 560 * (k < 0.5 ? 2 * k : 2 - 2 * k), dash: null };
  }
  const around = r.around === 'boss';
  const [cx, cy, radius] = around ? [boss.x, boss.y, 105] : [t.arena.width / 2, t.arena.height / 2, r.radius ?? 220];
  const angle = (s.clock / r.period) * TAU;
  return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius, dash: null };
};
