// Tout ce qui peut blesser Alma passe ici : le coup réel, et celui que son double aurait pris.
import { hurtAlma } from './damage.ts';
import type { GameEvent } from './events.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

/** `covers` dit si le coup porte en un point. Rend vrai si Alma vient d'être blessée. */
export const blow = (s: GameState, t: Tuning, ev: GameEvent[], covers: (x: number, y: number) => boolean): boolean => {
  const a = s.alma;
  const real = covers(a.x, a.y);
  // Frôler : la ruée l'a sauvée, en traversant le coup ou en quittant l'endroit où elle serait allée.
  if (a.ghost > 0 && (real ? a.invuln > 0 : covers(a.ghostX, a.ghostY))) a.brushed = true;
  if (!real) return false;
  const before = a.hp;
  hurtAlma(s, t, ev);
  return a.hp < before;
};
