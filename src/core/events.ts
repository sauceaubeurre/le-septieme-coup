// Le journal : tout ce qui s'est passé pendant un pas. Le rendu, le son et les robots le lisent.
import type { Attack, EnemyKind } from './types.ts';

export type Side = 'front' | 'flank' | 'back';
export type Heat = 'cold' | 'red' | 'white';
type At = { x: number; y: number };

export type GameEvent =
  | ({ type: 'shot'; ball: number; angle: number } & At)
  | ({ type: 'dryFire' } & At)
  | ({ type: 'plant'; ball: number; where: 'wall' | 'shield' | 'ground' } & At)
  | ({ type: 'graze'; enemy: number } & At)
  | { type: 'recall'; balls: number }
  | ({ type: 'launch'; ball: number; index: number } & At)
  | ({ type: 'hit'; ball: number; enemy: number; kind: EnemyKind; damage: number; heat: Heat; side: Side; notches: number } & At)
  | ({ type: 'back'; ball: number } & At)
  | ({ type: 'sixth'; enemy: number } & At)
  | ({ type: 'seventh'; enemy: number; damage: number; angle: number } & At)
  | ({ type: 'splash'; enemy: number; damage: number } & At)
  | ({ type: 'kill'; enemy: number; kind: EnemyKind } & At)
  | ({ type: 'spawn'; enemy: number; kind: EnemyKind; raised?: boolean } & At)
  | ({ type: 'telegraph'; enemy: number; attack: Attack; steps: number } & At)
  | ({ type: 'strike'; enemy: number; attack: Attack } & At)
  | ({ type: 'dash'; dx: number; dy: number } & At)
  | ({ type: 'hurt'; hp: number } & At)
  /** Le geste demandé pendant sa recharge. */
  | ({ type: 'gestureDry' } & At)
  /** Le coup de pelle, ce qu'il repousse et ce qu'il renvoie. */
  | ({ type: 'swing'; angle: number } & At)
  | ({ type: 'shove'; enemy: number; damage: number } & At)
  | ({ type: 'reflect'; ember: number } & At)
  /** Une braise renvoyée qui touche. */
  | ({ type: 'burn'; enemy: number; damage: number } & At)
  /** L'encens refroidit une balle plantée qui était rouge. */
  | ({ type: 'chill'; ball: number } & At)
  | ({ type: 'phase'; enemy: number; stage: number } & At)
  | ({ type: 'nearMiss' } & At)
  | ({ type: 'loosen'; charge: number; of: number } & At)
  | ({ type: 'heal'; hp: number } & At)
  | { type: 'overflow' }
  | { type: 'salvoEnd'; balls: number; best: number }
  | { type: 'whistle' }
  | { type: 'won' }
  | { type: 'lost' };
