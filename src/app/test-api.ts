// Poignée d'automatisation, pour les captures Playwright : n'existe qu'en développement.
import type { Recording } from '../core/index.ts';
import type { Game } from './game.ts';

export interface TestApi {
  start(seed: number): void;
  load(recording: Recording, steps: number): void;
  setFrozen(frozen: boolean): void;
  state(): unknown;
  fps(): { frames: number; worstDraw: number; meanDraw: number };
}

declare global {
  interface Window { septieme?: TestApi }
}

export const exposeTestApi = (game: Game): void => {
  window.septieme = {
    start: (seed) => game.start(seed),
    load: (recording, steps) => game.load(recording, steps),
    setFrozen: (frozen) => game.setFrozen(frozen),
    state: () => game.session.state,
    fps: () => game.timing(),
  };
};
