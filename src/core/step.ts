// Un pas de jeu : (état, entrées) → { état, journal }. Fonction pure.
import { moveAlma } from './alma.ts';
import { cloneState } from './clone.ts';
import { runCards, tickCards } from './effects/run.ts';
import { holdSwing } from './effects/swing.ts';
import { updateEmbers } from './embers.ts';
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
  a.shovelBuffer = input.shovel ? keep : Math.max(0, a.shovelBuffer - fade);
  a.recallBuffer = input.recall ? keep : Math.max(0, a.recallBuffer - fade);
  // Barillet vide : le clic sec répond à l'appui, sans attendre la cadence de tir.
  if (input.fire && !a.fireHeld && !s.balls.some((b) => b.state === 'chamber')) ev.push({ type: 'dryFire', x: a.x, y: a.y });
  // Geste encore en recharge quand la mémoire de l'appui s'éteindra : il répond quand même.
  if (input.shovel && !t.cards.some((c) => c.trigger === 'press' && (s.cards[c.id]?.wait ?? 0) <= keep)) {
    ev.push({ type: 'gestureDry', x: a.x, y: a.y });
  }
  a.fireBuffer = input.fire && !a.fireHeld ? keep : Math.max(0, a.fireBuffer - fade);
  a.fireHeld = input.fire;
};

/** Une fois par ruée, et pas si Alma a tout de même été touchée ce pas-ci. */
const settleGraze = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  if (!a.brushed) return;
  a.brushed = false;
  if (ev.some((e) => e.type === 'hurt')) return;
  a.ghost = 0;
  ev.push({ type: 'nearMiss', x: a.x, y: a.y });
  runCards(s, t, ev, 'nearMiss');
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
  s.effects = 0;
  tickCards(s);
  // L'ordre d'un pas (GDD § 4).
  updateWaves(s, t, ev);
  moveAlma(s, input, t, ev);
  holdSwing(s, t, ev);
  runCards(s, t, ev, 'press');
  fire(s, input, t, ev);
  flyOut(s, t, ev);
  updateHeat(s, t, ev);
  startRecall(s, ev);
  resolveReturns(s, flyBack(s, t, ev), t, ev);
  tickSevens(s, t, ev);
  updateEnemies(s, t, ev);
  updateEmbers(s, t, ev);
  updateHazards(s, t, ev);
  settleGraze(s, t, ev);
  followHosts(s, t);
  endSalvo(s, t, ev);
  settle(s, ev);
  return { state: s, events: ev };
};
