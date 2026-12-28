// Le plomb rougit dès qu'Alma s'est écartée de l'endroit du tir, et le reste.
import { dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

export const updateHeat = (s: GameState, t: Tuning): void => {
  for (const b of s.balls) {
    if (b.red || (b.state !== 'out' && b.state !== 'planted')) continue;
    if (!t.rules.coldLead || dist(s.alma.x, s.alma.y, b.fromX, b.fromY) >= t.heat.redDistance) b.red = true;
  }
};
