// « Tout coup reçu était évitable » : chaque coup est rejoué, à trois niveaux d'exigence.
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { createAnnals } from './cause.ts';
import { hasEscape } from './escape.ts';
import type { Moment } from './escape.ts';

/**
 * reactive : sortie en réagissant 300 ms après l'annonce (le robot « correct ») ;
 * instant : seulement en réagissant à l'annonce même ; early : seulement en s'étant placée 0,5 s avant ;
 * none : aucune sortie trouvée ; unknown : auteur du coup non retrouvé.
 */
export type Level = 'reactive' | 'instant' | 'early' | 'none' | 'unknown';
export interface Example { seed: number; step: number; cause: string; level: Level }
export interface Fairness {
  hits: number; levels: Record<Level, number>; examples: Example[];
  /** Coups non évitables à 300 ms : par auteur, et combien avec la ruée indisponible. */
  causes: Record<string, number>; noDash: number;
}

export const emptyFairness = (): Fairness =>
  ({ hits: 0, levels: { reactive: 0, instant: 0, early: 0, none: 0, unknown: 0 }, examples: [], causes: {}, noDash: 0 });

const REACTION = 18;
const ANTICIPATION = 30;
const SIZE = 256;

export const createChecker = (t: Tuning, seed: number) => {
  const ring: (Moment | undefined)[] = new Array<Moment | undefined>(SIZE).fill(undefined);
  const annals = createAnnals(t);
  const report = emptyFairness();

  const judge = (before: GameState, after: GameState): void => {
    const cause = annals.find(before, after);
    const replay = { ring, hit: after.step, t };
    const oldest = Math.max(0, after.step - SIZE + 1);
    const from = (step: number): boolean => hasEscape(replay, Math.max(oldest, step));
    let level: Level = 'unknown';
    if (cause) {
      level = from(cause.announced + REACTION) ? 'reactive'
        : from(cause.announced) ? 'instant'
          : from(cause.announced - ANTICIPATION) ? 'early' : 'none';
    }
    report.hits++;
    report.levels[level]++;
    if (level === 'reactive') return;
    const label = cause?.label ?? '?';
    report.causes[label] = (report.causes[label] ?? 0) + 1;
    const reacting = ring[Math.max(oldest, (cause?.announced ?? after.step) + REACTION) % SIZE];
    if (reacting && (reacting.state.alma.dashCooldown > 1 || reacting.state.alma.dash > 0)) report.noDash++;
    if (report.examples.length < 3) report.examples.push({ seed, step: after.step, cause: label, level });
  };

  return {
    report,
    add(before: GameState, input: Input, after: GameState, events: readonly GameEvent[]): void {
      ring[before.step % SIZE] = { state: before, input };
      annals.note(events, after.step);
      if (events.some((e) => e.type === 'hurt')) judge(before, after);
      annals.settle(after.rings.length);
    },
  };
};

export const addFairness = (into: Fairness, more: Fairness): void => {
  into.hits += more.hits;
  into.noDash += more.noDash;
  for (const k of Object.keys(into.levels) as Level[]) into.levels[k] += more.levels[k];
  for (const [k, v] of Object.entries(more.causes)) into.causes[k] = (into.causes[k] ?? 0) + v;
  // Les cas sans sortie d'abord : ce sont eux qu'il faut pouvoir reproduire.
  const order: Level[] = ['none', 'unknown', 'early', 'instant', 'reactive'];
  into.examples = [...into.examples, ...more.examples]
    .sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level) || a.seed - b.seed)
    .slice(0, 8);
};
