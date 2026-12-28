// « Tout coup reçu était évitable » : chaque coup est rejoué, à trois niveaux d'exigence.
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { createAnnals } from './cause.ts';
import { escapeFrom } from './escape.ts';
import type { Moment, Way } from './escape.ts';
import { emptyFairness } from './verdict.ts';
import type { Level } from './verdict.ts';

export { addFairness, emptyFairness } from './verdict.ts';
export type { Example, Fairness, Level } from './verdict.ts';

const REACTION = 18;
const ANTICIPATION = 30;
/** Au-delà d'une seconde et demie avant le coup, on ne cherche plus : une braise vole bien plus longtemps. */
const HORIZON = 90;
/** Départs plus tardifs essayés quand le premier ne trouve rien, en pas avant le coup. */
const LATER = [60, 40, 24, 12];
const SIZE = 256;

export const createChecker = (t: Tuning, seed: number) => {
  const ring: (Moment | undefined)[] = new Array<Moment | undefined>(SIZE).fill(undefined);
  const annals = createAnnals(t);
  const report = emptyFairness();

  const judge = (before: GameState, after: GameState, events: readonly GameEvent[]): void => {
    const cause = annals.find(before, after, events);
    const replay = { ring, hit: after.step, t };
    const oldest = Math.max(0, after.step - SIZE + 1, after.step - HORIZON);
    // Les plans essayés ne changent de cap qu'une fois : sur une longue course ils se heurtent à autre chose.
    // Partir plus tard que `first` reste permis (on a seulement réagi plus lentement) : on l'essaie aussi.
    const from = (first: number): Way => {
      const start = Math.max(oldest, first);
      let way = escapeFrom(replay, start);
      for (const back of LATER) if (!way && after.step - back > start) way = escapeFrom(replay, after.step - back);
      return way;
    };
    let level: Level = 'unknown';
    if (cause) {
      const reactive = from(cause.announced + REACTION);
      level = reactive ? 'reactive'
        : from(cause.announced) ? 'instant'
          : from(cause.announced - ANTICIPATION) ? 'early' : 'none';
      if (reactive === 'swing') report.swing++;
    }
    report.hits++;
    report.levels[level]++;
    const label = cause?.label ?? '?';
    report.by[label] = (report.by[label] ?? 0) + 1;
    if (level === 'reactive') return;
    report.causes[label] = (report.causes[label] ?? 0) + 1;
    const reacting = ring[Math.max(oldest, (cause?.announced ?? after.step) + REACTION) % SIZE];
    if (reacting && (reacting.state.alma.dashCooldown > 1 || reacting.state.alma.dash > 0)) report.noDash++;
    // Sept coups au plus par combat (cinq vies, deux clous) : on les garde tous.
    report.examples.push({ seed, step: after.step, cause: label, level });
  };

  return {
    report,
    add(before: GameState, input: Input, after: GameState, events: readonly GameEvent[]): void {
      ring[before.step % SIZE] = { state: before, input };
      annals.note(before, after, events);
      if (events.some((e) => e.type === 'hurt')) judge(before, after, events);
      annals.settle(after.rings.length);
    },
  };
};
