// Le plomb rougit dès qu'Alma s'est écartée de l'endroit du tir, et le reste. Sauf sous l'encens.
import type { GameEvent } from './events.ts';
import { dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { Ball, GameState } from './types.ts';

/** L'encens, autour d'un Thuriféraire ou dans un nuage tombé, refroidit le plomb planté : il faudra s'en
 * écarter de nouveau. */
const chilled = (s: GameState, b: Ball, t: Tuning): boolean => b.state === 'planted' && (
  s.enemies.some((e) => e.kind === 'thurifer' && e.hp > 0 && dist(e.x, e.y, b.x, b.y) <= t.thurifer.chill)
  || s.clouds.some((c) => c.time >= c.delay && dist(c.x, c.y, b.x, b.y) <= t.thurifer.chill));

export const updateHeat = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const b of s.balls) {
    if (b.state !== 'out' && b.state !== 'planted') continue;
    if (chilled(s, b, t)) {
      if (b.red) ev.push({ type: 'chill', ball: b.id, x: b.x, y: b.y });
      b.red = false;
      b.fromX = s.alma.x;
      b.fromY = s.alma.y;
    } else if (!b.red && (!t.rules.coldLead || dist(s.alma.x, s.alma.y, b.fromX, b.fromY) >= t.heat.redDistance)) {
      b.red = true;
    }
  }
};
