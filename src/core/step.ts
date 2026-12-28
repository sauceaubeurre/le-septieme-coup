// Un pas de jeu : (état, entrées) → { état, journal }. Fonction pure.
import { moveAlma } from './alma.ts';
import { cloneState } from './clone.ts';
import type { GameEvent } from './events.ts';
import { updateEnemies } from './foes/update.ts';
import { updateHazards } from './hazards.ts';
import { updateHeat } from './heat.ts';
import type { Input } from './input.ts';
import { endSalvo, resolveReturns, tickSevens } from './notch.ts';
import { flyBack, startRecall } from './recall.ts';
import { fire, flyOut, followHosts } from './shoot.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';
import { updateWaves } from './waves.ts';

export interface StepResult { state: GameState; events: GameEvent[] }

/** Une action demandée un peu trop tôt reste en mémoire 100 ms. */
const remember = (s: GameState, input: Input, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  const keep = t.alma.buffer;
  const fade = s.freeze > 0 ? 0 : 1;
  a.dashBuffer = input.dash ? keep : Math.max(0, a.dashBuffer - fade);
  a.recallBuffer = input.recall ? keep : Math.max(0, a.recallBuffer - fade);
  // Barillet vide : le clic sec répond à l'appui, sans attendre la cadence de tir.
  if (input.fire && !a.fireHeld && !s.balls.some((b) => b.state === 'chamber')) ev.push({ type: 'dryFire', x: a.x, y: a.y });
  a.fireBuffer = input.fire && !a.fireHeld ? keep : Math.max(0, a.fireBuffer - fade);
  a.fireHeld = input.fire;
};

const settle = (s: GameState, ev: GameEvent[]): void => {
  if (s.status !== 'play' || !s.bossDown || s.salvo || s.enemies.some((e) => e.sevenIn > 0)) return;
  s.status = 'won';
  ev.push({ type: 'won' });
};

export const step = (previous: GameState, input: Input, t: Tuning): StepResult => {
  if (previous.status !== 'play') return { state: previous, events: [] };
  const s = cloneState(previous);
  const ev: GameEvent[] = [];
  s.step++;
  remember(s, input, t, ev);
  if (s.freeze > 0) {
    s.freeze--;
    return { state: s, events: ev };
  }
  s.clock++;
  updateWaves(s, t, ev);
  moveAlma(s, input, t, ev);
  fire(s, input, t, ev);
  flyOut(s, t, ev);
  updateHeat(s, t);
  startRecall(s, t, ev);
  resolveReturns(s, flyBack(s, t, ev), t, ev);
  tickSevens(s, t, ev);
  updateEnemies(s, t, ev);
  updateHazards(s, t, ev);
  followHosts(s, t);
  endSalvo(s, t, ev);
  settle(s, ev);
  return { state: s, events: ev };
};
