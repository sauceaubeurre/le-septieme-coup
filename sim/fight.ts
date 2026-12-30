// Un combat joué par un robot, avec le moteur tel quel.
import { createGame, step, STEPS_PER_SECOND } from '../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../src/core/index.ts';
import { createBot } from './bots/index.ts';
import type { Profile } from './bots/profiles.ts';
import { createChecker } from './fairness/check.ts';
import type { Fairness } from './fairness/check.ts';
import { createTally } from './metrics.ts';
import type { FightResult } from './metrics.ts';

/** 400 s au plus par combat. */
export const MAX_STEPS = 400 * STEPS_PER_SECOND;

export type Outcome = FightResult & { fairness?: Fairness };

/** La variante « sans aucun pénitent » ne vaut que s'il n'en existe vraiment aucun. */
const assertNoPenitent = (s: GameState, events: readonly GameEvent[]): void => {
  if (s.enemies.some((e) => e.kind === 'penitent') || events.some((e) => e.type === 'spawn' && e.kind === 'penitent')) {
    throw new Error(`Un pénitent existe au pas ${s.step} malgré la suppression totale`);
  }
};

export const fight = (p: Profile, seed: number, t: Tuning, check = false, patch?: (s: GameState) => void): Outcome => {
  let state = createGame(seed, t);
  if (!t.rules.penitents) assertNoPenitent(state, []);
  const bot = createBot(p, seed, t);
  const tally = createTally(t, seed);
  const checker = check ? createChecker(t, seed) : null;
  let events: GameEvent[] = [];
  while (state.status === 'play' && state.step < MAX_STEPS) {
    const input = bot.act(state, events);
    const r = step(state, input, t);
    if (!t.rules.penitents) assertNoPenitent(r.state, r.events);
    tally.add(state, r.state, r.events);
    checker?.add(state, input, r.state, r.events);
    patch?.(r.state);
    state = r.state;
    events = r.events;
  }
  return checker ? { ...tally.result(state), fairness: checker.report } : tally.result(state);
};
