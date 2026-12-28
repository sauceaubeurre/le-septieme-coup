// Fabrique un robot à partir d'un profil et d'une graine.
import { NO_INPUT } from '../../src/core/index.ts';
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { createMemory, observe } from './memory.ts';
import { flail } from './panic.ts';
import { play } from './player.ts';
import type { Profile } from './profiles.ts';
import { createRandom } from './random.ts';

export interface Bot {
  /** Les entrées du prochain pas, d'après l'état et le journal du pas précédent. */
  act: (s: GameState, events: readonly GameEvent[]) => Input;
}

export const createBot = (p: Profile, seed: number, t: Tuning): Bot => {
  const m = createMemory(createRandom(seed * 7919 + 13));
  return {
    act(s, events) {
      observe(m, p, events, s.clock);
      // Pendant le gel, rien ne bouge : on garde la main en place, sans nouveau front.
      if (s.freeze > 0) return { ...m.last, dash: false, recall: p.auto, shovel: false };
      const live = s.enemies.filter((e) => e.hp > 0);
      if (p.panic) m.last = flail(s, m, live);
      else m.last = live.length ? play(s, t, p, m, live) : { ...NO_INPUT, recall: p.auto };
      return m.last;
    },
  };
};
