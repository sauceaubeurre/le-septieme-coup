// Là où Alma sera dans `steps` pas si elle garde sa course.
import { clamp } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { GameState, Point } from '../types.ts';

export const ahead = (s: GameState, t: Tuning, steps: number): Point => ({
  x: clamp(s.alma.x + s.alma.vx * steps, 20, t.arena.width - 20),
  y: clamp(s.alma.y + s.alma.vy * steps, 20, t.arena.height - 20),
});
