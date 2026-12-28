// La porte d'entrée du moteur.
export { createGame } from './create.ts';
export type { GameEvent, Heat, Side } from './events.ts';
export { NO_INPUT } from './input.ts';
export type { Input } from './input.ts';
export { threatens } from './foes/threat.ts';
export { ahead } from './foes/predict.ts';
export { previewRecall } from './preview.ts';
export type { Preview, Thread } from './preview.ts';
export { decodeInput, encodeInput, replay } from './replay.ts';
export type { Frame, Recording } from './replay.ts';
export { step } from './step.ts';
export type { StepResult } from './step.ts';
export { DEFAULT_TUNING } from './tuning.ts';
export type { Tuning } from './tuning.ts';
export type * from './types.ts';
export { angleDiff, clamp, dist, segDist, TAU } from './math.ts';
export { ms, perSecond, STEPS_PER_SECOND } from './units.ts';
