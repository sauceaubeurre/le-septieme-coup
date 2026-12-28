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
  | ({ type: 'spawn'; enemy: number; kind: EnemyKind } & At)
  | ({ type: 'telegraph'; enemy: number; attack: Attack; steps: number } & At)
  | ({ type: 'strike'; enemy: number; attack: Attack } & At)
  | ({ type: 'dash'; dx: number; dy: number } & At)
  | ({ type: 'hurt'; hp: number } & At)
  | { type: 'salvoEnd'; balls: number; best: number }
  | { type: 'whistle' }
  | { type: 'won' }
  | { type: 'lost' };
