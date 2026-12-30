// Les fiches à cinq champs (GDD § 7 et § 8) : action, déclencheur, effet, gain, limite.
// Le moteur d'effets les lit ; le Milestone 3 ajoutera des talents sans toucher au moteur.
import { deg, ms } from '../units.ts';

export type Trigger = 'press' | 'nearMiss';
export type Effect =
  /** `active` : pas pendant lesquels le geste reste dangereux, le premier compris (1 : un seul instant). */
  | { kind: 'swing'; arc: number; range: number; damage: number; push: number; reflect: number; stun: number; active: number }
  | { kind: 'nail'; charges: number };

export interface Card {
  id: string;
  action: 'gesture' | 'dash';
  trigger: Trigger;
  effect: Effect;
  gain: 'room' | 'life';
  /** Délai entre deux usages, et usages par combat (0 : sans limite). */
  limit: { cooldown: number; perFight: number };
}

/** L'équipement de départ : la pelle, et le clou que trois frôlements arrachent. */
export const BASE_CARDS: readonly Card[] = [
  {
    id: 'shovel', action: 'gesture', trigger: 'press', gain: 'room',
    effect: { kind: 'swing', arc: deg(120), range: 105, damage: 1, push: 100, reflect: 2, stun: ms(300), active: 6 },
    limit: { cooldown: ms(1500), perFight: 0 },
  },
  {
    id: 'nails', action: 'dash', trigger: 'nearMiss', gain: 'life',
    effect: { kind: 'nail', charges: 3 },
    limit: { cooldown: 0, perFight: 2 },
  },
];
