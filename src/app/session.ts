// Un combat joué : avance le moteur, enregistre les entrées, compte ce que le Milestone 1 veut mesurer.
import { createGame, encodeInput, previewRecall, step } from '../core/index.ts';
import type { GameEvent, Input, Preview, Recording, Tuning } from '../core/index.ts';

export interface Stats {
  salvos: number; previewed: number; holds: number[]; goodSalvos: number; devices: string[];
  /** Combats lancés depuis l'ouverture de la page, frôlements et clous arrachés. */
  attempt: number; nearMisses: number; heals: number;
  /** Le train est parti avant la chute du Prélat. */
  missed: boolean;
  /** Une partie jouée avec « Dégâts +20 % » : hors des résultats officiels. */
  test: boolean;
}

/** En dessous de 150 ms, l'appui est un rappel direct : il ne compte pas comme un aperçu. */
const TAP_STEPS = 9;

export const createSession = (seed: number, initial: Tuning, attempt = 1) => {
  let tuning = structuredClone(initial);
  let state = createGame(seed, tuning);
  let previous = state;
  const recording: Recording = { version: 2, seed, tuning: structuredClone(initial), changes: [], frames: [] };
  const stats: Stats = { salvos: 0, previewed: 0, holds: [], goodSalvos: 0, devices: [], attempt, nearMisses: 0, heals: 0, missed: false, test: initial.boost !== 1 };
  if (stats.test) recording.test = true;
  let held = 0;
  let lastHold = 0;
  let sinceRelease = 1000;
  let changed = false;

  return {
    get state() { return state; },
    get previous() { return previous; },
    get tuning() { return tuning; },
    stats,
    recording,
    setTuning(next: Tuning): void { tuning = next; changed = true; },
    /** Ce que le jeu montre : l'aperçu tenu, ou rien. */
    preview(input: Input): Preview | null {
      return input.preview && !state.salvo ? previewRecall(state, tuning) : null;
    },
    advance(input: Input, device: string): GameEvent[] {
      if (state.status !== 'play') return [];
      if (changed) recording.changes.push({ step: recording.frames.length, tuning: structuredClone(tuning) });
      changed = false;
      if (tuning.boost !== 1) { stats.test = true; recording.test = true; }
      recording.frames.push(encodeInput(input));
      if (input.preview) held++;
      else if (held > 0) {
        if (held >= TAP_STEPS) { lastHold = held; sinceRelease = 0; }
        held = 0;
      }
      sinceRelease++;
      previous = state;
      const result = step(state, input, tuning);
      state = result.state;
      for (const e of result.events) {
        if (e.type === 'recall') {
          stats.salvos++;
          if (sinceRelease < 12 && lastHold > 0) { stats.previewed++; stats.holds.push(lastHold); lastHold = 0; }
          if (!stats.devices.includes(device)) stats.devices.push(device);
        }
        if (e.type === 'salvoEnd' && e.best >= 3) stats.goodSalvos++;
        if (e.type === 'nearMiss') stats.nearMisses++;
        if (e.type === 'heal') stats.heals++;
        if (e.type === 'departed') stats.missed = true;
      }
      return result.events;
    },
  };
};
export type Session = ReturnType<typeof createSession>;
