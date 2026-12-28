import { createGame, DEFAULT_TUNING, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { spawnEnemy } from '../../src/core/spawn.ts';
import type { Enemy, EnemyKind } from '../../src/core/types.ts';

/** Arène vide, sans ennemi. */
export const emptyGame = (t: Tuning = DEFAULT_TUNING): GameState => {
  const s = createGame(1, t);
  s.enemies = [];
  return s;
};

/** Ennemi figé : étourdi pour toujours, il ne bouge ni n'attaque. */
export const statue = (s: GameState, kind: EnemyKind, x: number, y: number, facing = Math.PI, t = DEFAULT_TUNING): Enemy => {
  const e = spawnEnemy(s, t, kind, x, y);
  e.facing = facing;
  e.stun = 1e9;
  return e;
};

export const plant = (s: GameState, i: number, x: number, y: number, from: { x: number; y: number }, red = true): void => {
  Object.assign(s.balls[i]!, { state: 'planted', x, y, fromX: from.x, fromY: from.y, red, order: s.shots++ });
};

export const run = (
  state: GameState, steps: number, input: (i: number) => Partial<Input> = () => ({}), t: Tuning = DEFAULT_TUNING,
): { state: GameState; events: GameEvent[] } => {
  let s = state;
  const events: GameEvent[] = [];
  for (let i = 0; i < steps; i++) {
    const r = step(s, { ...NO_INPUT, ...input(i) }, t);
    s = r.state;
    events.push(...r.events);
  }
  return { state: s, events };
};

export const count = (events: GameEvent[], type: GameEvent['type']): number => events.filter((e) => e.type === type).length;
