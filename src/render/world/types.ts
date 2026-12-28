// Ce que l'image retient d'une image à l'autre. Rien ici ne pèse sur les règles.
import type { EnemyKind } from '../../core/index.ts';
import type { RGB } from '../palette.ts';
import type { Spring } from '../fx/springs.ts';

export interface FoeMemory {
  kind: EnemyKind; x: number; y: number; radius: number; facing: number;
  /** Instant d'apparition, en secondes d'image : sert à l'entrée en scène. */
  born: number;
  /** La cible se fige 33 ms et blanchit sous un retour. */
  flinch: number; flash: number; holdX: number; holdY: number;
  moving: boolean;
  /** Crans montrés autour d'elle, et le ressort qui les fait claquer. */
  notches: number; pop: Spring; open: Spring;
}

export type BurstKind = 'muzzle' | 'seven' | 'shock' | 'converge' | 'ping' | 'clank' | 'swipe' | 'scorch' | 'blot' | 'entrance' | 'gutter';

/** Un effet daté, en px de vue (au sol pour les décalques et les ondes). */
export interface Burst { kind: BurstKind; x: number; y: number; angle: number; age: number; life: number; size: number; color?: RGB }

export interface TrailPoint { x: number; y: number; t: number }

export interface Ghost { x: number; y: number; age: number; flip: boolean }
