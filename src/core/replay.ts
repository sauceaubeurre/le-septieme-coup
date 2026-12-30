// Enregistrement d'une partie : la graine, les nombres et les entrées suffisent à la rejouer.
import { createGame } from './create.ts';
import type { GameEvent } from './events.ts';
import type { Input } from './input.ts';
import { step } from './step.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

export type Frame = [moveX: number, moveY: number, aim: number, flags: number];
export interface Recording {
  version: 2; seed: number; tuning: Tuning; changes: { step: number; tuning: Tuning }[]; frames: Frame[];
  /** Vrai si la partie a utilisé un réglage de test : elle ne compte pas dans les résultats officiels. */
  test?: true;
}

export const encodeInput = (i: Input): Frame =>
  [i.moveX, i.moveY, i.aim,
    (i.fire ? 1 : 0) | (i.dash ? 2 : 0) | (i.recall ? 4 : 0) | (i.preview ? 8 : 0) | (i.shovel ? 16 : 0)];

export const decodeInput = ([moveX, moveY, aim, flags]: Frame): Input => ({
  moveX, moveY, aim, fire: (flags & 1) > 0, dash: (flags & 2) > 0, recall: (flags & 4) > 0, preview: (flags & 8) > 0,
  shovel: (flags & 16) > 0,
});

export const replay = (rec: Recording, onStep?: (s: GameState, ev: GameEvent[], i: Input) => void): GameState => {
  let tuning = rec.tuning;
  let state = createGame(rec.seed, tuning);
  rec.frames.forEach((frame, index) => {
    tuning = rec.changes.find((c) => c.step === index)?.tuning ?? tuning;
    const input = decodeInput(frame);
    const result = step(state, input, tuning);
    state = result.state;
    onStep?.(state, result.events, input);
  });
  return state;
};
