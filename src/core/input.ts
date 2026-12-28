// Ce que le joueur demande pendant un pas. `dash`, `recall` et `shovel` sont des fronts : vrais un seul pas.
export interface Input {
  moveX: number;
  moveY: number;
  aim: number;
  fire: boolean;
  dash: boolean;
  recall: boolean;
  preview: boolean;
  shovel: boolean;
}

export const NO_INPUT: Input = {
  moveX: 0, moveY: 0, aim: 0, fire: false, dash: false, recall: false, preview: false, shovel: false,
};
