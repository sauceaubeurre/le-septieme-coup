// Contrat entre l'application et le rendu. Le rendu lit l'état et le journal, il ne décide d'aucune règle.
import type { GameEvent, GameState, Preview, Tuning } from '../core/index.ts';

export interface Frame {
  state: GameState;
  /** État au pas précédent, pour interpoler avec `alpha` (0 à 1). */
  previous: GameState;
  alpha: number;
  /** Tout le journal depuis l'image précédente. */
  events: readonly GameEvent[];
  /** Fils à montrer (aperçu tenu, ou éclair après un clic à vide), sinon null. */
  preview: Preview | null;
  tuning: Tuning;
  /** Secondes écoulées depuis l'image précédente ; 0 quand le jeu est figé. */
  dt: number;
}

export interface ViewOptions {
  /** 0 à 1. */
  shake: number;
  flashes: boolean;
}

export interface Renderer {
  /** Taille de la fenêtre en px CSS, et rapport de pixels de l'écran. */
  resize(width: number, height: number, ratio: number): void;
  render(frame: Frame): void;
  /** Nouveau combat : effacer particules, secousses et traces. */
  reset(): void;
}

export type CreateRenderer = (canvas: HTMLCanvasElement, options: ViewOptions) => Renderer;
