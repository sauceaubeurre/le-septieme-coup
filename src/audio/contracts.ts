// Contrat entre l'application et le son. Le son lit l'état et le journal, il ne décide d'aucune règle.
import type { GameEvent, GameState } from '../core/index.ts';

/** Les annonces du pénitent et du duelliste : sifflet d'origine (A) ou vapeur et fer (B). */
export type Cues = 'whistle' | 'steam';

export interface AudioEngine {
  /** À appeler au premier geste de l'utilisateur : le navigateur bloque le son avant. */
  unlock(): void;
  handle(events: readonly GameEvent[], state: GameState): void;
  /** Corde de l'aperçu : crans attendus sur la meilleure cible, null quand on relâche. */
  tension(notches: number | null): void;
  setMuted(muted: boolean): void;
  /** La voix « Maman ? », à l'essai au Milestone 1. */
  setVoice(enabled: boolean): void;
  setCues(cues: Cues): void;
}

export type CreateAudio = () => AudioEngine;
