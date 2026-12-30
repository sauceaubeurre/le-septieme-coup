// Ce que la foule partage : annoncer, frapper, récupérer, et ne pas attaquer à plus de quatre.
import type { GameEvent } from '../events.ts';
import type { Tuning } from '../tuning.ts';
import type { MinionSpec } from '../tuning-foes.ts';
import type { Attack, Enemy, GameState } from '../types.ts';

/** Une seconde d'attente au plus sur une annonce, tous motifs confondus. */
export const MAX_WAIT = 60;

/** Combien de pas cette annonce peut encore attendre. */
export const slack = (e: Enemy): number => Math.max(0, e.base + MAX_WAIT - e.duration);

/** Allonge l'annonce, sans dépasser ce qui reste, et le dit au journal. */
export const extend = (e: Enemy, duration: number, ev: GameEvent[]): number => {
  const wait = Math.min(Math.max(0, duration - e.duration), slack(e));
  if (wait > 0) {
    e.duration += wait;
    ev.push({ type: 'wait', enemy: e.id, steps: wait });
  }
  return wait;
};

export const announce = (e: Enemy, attack: Attack, steps: number, ev: GameEvent[]): void => {
  e.attack = attack;
  e.phase = 'tele';
  e.time = 0;
  e.duration = steps;
  e.base = steps;
  ev.push({ type: 'telegraph', enemy: e.id, attack, steps, x: e.x, y: e.y });
};

/** Vrai tant que moins de quatre ennemis de la foule attaquent. La cloche n'est pas une attaque. */
export const mayAttack = (s: GameState, t: Tuning): boolean =>
  s.enemies.filter((f) => f.kind !== 'prelate' && f.kind !== 'ringer' && f.hp > 0
    && (f.phase === 'tele' || f.phase === 'act')).length < t.crowdAttackers;

export interface Moves {
  /** Une fois, au moment où le coup part. */
  strike?: () => void;
  /** À chaque pas tant que le coup dure. */
  during?: () => void;
  /** Le repos après la récupération. */
  rest: () => number;
}

/** Les pas d'annonce, de coup et de récupération. La marche appartient à chacun. */
export const attackCycle = (e: Enemy, spec: MinionSpec, ev: GameEvent[], moves: Moves): void => {
  if (e.phase === 'tele') {
    if (e.time < e.duration) return;
    e.phase = 'act';
    e.time = 0;
    ev.push({ type: 'strike', enemy: e.id, attack: e.attack, x: e.x, y: e.y });
    moves.strike?.();
  } else if (e.phase === 'act') {
    moves.during?.();
    if (e.time < spec.strike) return;
    e.phase = 'rec';
    e.time = 0;
    e.duration = spec.recover;
  } else if (e.time >= e.duration) {
    e.phase = 'walk';
    e.time = 0;
    e.rest = moves.rest();
  }
};
