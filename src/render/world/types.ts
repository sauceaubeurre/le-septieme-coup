// Ce que l'image retient d'une image à l'autre. Rien ici ne pèse sur les règles.
import type { EnemyKind } from '../../core/index.ts';
import type { RGB } from '../palette.ts';
import type { Spring } from '../fx/springs.ts';
import type { Tele } from './telegraph.ts';

export interface FoeMemory {
  kind: EnemyKind; x: number; y: number; radius: number; facing: number;
  /** Instant d'apparition, en secondes d'image : sert à l'entrée en scène. */
  born: number;
  /** La cible se fige 33 ms et blanchit sous un retour. */
  flinch: number; flash: number; holdX: number; holdY: number;
  moving: boolean;
  /** Crans montrés autour d'elle, et le ressort qui les fait claquer. */
  notches: number; pop: Spring; open: Spring;
  /** La cloche du Sonneur et l'encensoir : deux pendules. */
  sway: Spring;
  /** L'annonce en cours, telle qu'on la remplit. */
  tele?: Tele | undefined;
}

export type BurstKind = 'muzzle' | 'seven' | 'shock' | 'converge' | 'ping' | 'clank' | 'swipe' | 'scorch' | 'blot' | 'entrance' | 'gutter'
  | 'swing' | 'impact' | 'reflect' | 'burn' | 'chill' | 'toll' | 'graze' | 'pulled' | 'healed' | 'ready' | 'stage' | 'dry'
  | 'mend' | 'crosses' | 'don' | 'toss' | 'hoot' | 'miss' | 'cold' | 'notch';

/** Un effet daté, en px de vue (au sol pour les décalques et les ondes). */
export interface Burst {
  kind: BurstKind; x: number; y: number; angle: number; age: number; life: number; size: number; color?: RGB;
  /** Liens entre deux corps : les numéros suivis, ou le point de départ en px de vue. */
  from?: number; to?: number; ox?: number; oy?: number;
}

export interface TrailPoint { x: number; y: number; t: number }

export interface Ghost { x: number; y: number; age: number; flip: boolean }
