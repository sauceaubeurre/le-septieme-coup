// Un combat neuf, à partir d'une graine.
import type { Tuning } from './tuning.ts';
import type { Ball, GameState } from './types.ts';
import { spawnOpening } from './waves.ts';

const newBall = (id: number): Ball => ({
  id, state: 'chamber', x: 0, y: 0, vx: 0, vy: 0, travelled: 0, fromX: 0, fromY: 0,
  red: false, doused: false, host: -1, hostAngle: 0, hostRise: 0, order: 0, hit: [],
});

export const createGame = (seed: number, t: Tuning): GameState => {
  const s: GameState = {
    step: 0, clock: 0, rng: seed >>> 0, status: 'play',
    alma: {
      x: t.alma.startX, y: t.alma.startY, vx: 0, vy: 0, hp: t.alma.hp, aim: 0,
      dash: 0, dashX: 1, dashY: 0, dashCooldown: 0, invuln: 0, hurtInvuln: 0, fireCooldown: 0,
      fireHeld: false, dashBuffer: 0, fireBuffer: 0, recallBuffer: 0, shovelBuffer: 0,
      ghost: 0, ghostX: 0, ghostY: 0, ghostVx: 0, ghostVy: 0, brushed: false,
    },
    balls: Array.from({ length: t.ball.count }, (_, i) => newBall(i)),
    enemies: [], salvo: null, zones: [], rings: [], embers: [], clouds: [], graves: [], cards: {},
    freeze: 0, nextId: 1, shots: 0, wave: 0, bossDown: false, effects: 0, swinging: null,
  };
  spawnOpening(s, t);
  return s;
};
