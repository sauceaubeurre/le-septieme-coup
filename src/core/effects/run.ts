// Le moteur d'effets : une carte, un déclencheur, un effet, une limite. L'ordre est celui des cartes portées.
import type { GameEvent } from '../events.ts';
import type { Tuning } from '../tuning.ts';
import type { CardState, GameState } from '../types.ts';
import type { Card, Trigger } from './cards.ts';
import { swing } from './swing.ts';

/** Pas plus d'effets que cela par pas : au-delà, le moteur l'écrit au journal. */
export const MAX_EFFECTS = 64;

const stateOf = (s: GameState, id: string): CardState => (s.cards[id] ??= { wait: 0, uses: 0, charge: 0 });

export const tickCards = (s: GameState): void => {
  for (const c of Object.values(s.cards)) if (c.wait > 0) c.wait--;
};

/** Trois frôlements arrachent un clou. Un cercueil sans clou ne se charge pas. */
const nail = (s: GameState, st: CardState, charges: number, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  if (a.hp >= t.alma.hp) return;
  st.charge++;
  ev.push({ type: 'loosen', charge: st.charge, of: charges, x: a.x, y: a.y });
  if (st.charge < charges) return;
  st.charge = 0;
  st.uses++;
  a.hp++;
  ev.push({ type: 'heal', hp: a.hp, x: a.x, y: a.y });
};

const apply = (s: GameState, card: Card, st: CardState, t: Tuning, ev: GameEvent[]): void => {
  if (card.effect.kind === 'nail') return nail(s, st, card.effect.charges, t, ev);
  st.uses++;
  swing(s, card.id, card.effect, t, ev);
};

export const runCards = (s: GameState, t: Tuning, ev: GameEvent[], trigger: Trigger): void => {
  for (const card of t.cards) {
    if (card.trigger !== trigger || (trigger === 'press' && s.alma.shovelBuffer === 0)) continue;
    const st = stateOf(s, card.id);
    if (st.wait > 0 || (card.limit.perFight > 0 && st.uses >= card.limit.perFight)) continue;
    if (s.effects >= MAX_EFFECTS) {
      ev.push({ type: 'overflow' });
      return;
    }
    s.effects++;
    if (trigger === 'press') s.alma.shovelBuffer = 0;
    st.wait = card.limit.cooldown;
    apply(s, card, st, t, ev);
  }
};
