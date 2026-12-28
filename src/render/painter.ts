// Ce que la scène sait dessiner. Deux mises en œuvre : WebGL2, et Canvas 2D en secours.
import type { PieceId } from './atlas/pieces.ts';
import type { RGB } from './palette.ts';

/** Vue : px écran par px de vue, origine et taille du canvas, décalage de caméra en px de vue. */
export interface Xform { scale: number; ox: number; oy: number; width: number; height: number; camX: number; camY: number }

/** Réglages du ciel et du sol pour l'image courante, tous entre 0 et 1 sauf `time` (secondes). */
export interface Backdrop { time: number; rise: number; flash: number; negative: number; dim: number; hurry: number }

/** « ink » reçoit l'encrage au pochoir ; « hud » ignore la caméra. */
export type Layer = 'floor' | 'ink' | 'top' | 'hud';

export interface SpriteOpt { rot?: number; sx?: number; sy?: number; alpha?: number; tint?: RGB | undefined }

/** `mid` et `half` : secteur ; `squash` : écrasement vertical (0.75 au sol) ; `dots` : trame de points. */
export interface ArcOpt { mid?: number; half?: number; squash?: number; dots?: boolean }

export interface Painter {
  begin(view: Xform, back: Backdrop): void;
  /** Change de calque. `shift` : décalage d'encre en px de vue, pour « ink ». */
  layer(name: Layer, shift?: number): void;
  /**
   * Segment à bouts ronds, en coordonnées de vue. Avec `squash`, le rayon est mesuré au sol.
   * `inner` : épaisseur du trait de contour ; sans lui, la forme est pleine.
   */
  capsule(ax: number, ay: number, bx: number, by: number, r: number, color: RGB, alpha?: number, squash?: number, inner?: number): void;
  /** Disque, anneau ou secteur centré en (x, y), entre les rayons r0 et r1. */
  arc(x: number, y: number, r0: number, r1: number, color: RGB, alpha?: number, o?: ArcOpt): void;
  /** Polygone convexe, liste plate x, y. */
  poly(points: readonly number[], color: RGB, alpha?: number): void;
  sprite(id: PieceId, x: number, y: number, o?: SpriteOpt): void;
  /** Ruban de cuivre de la tête vers la queue. `heat` : 0 froid, 1 rouge, 2 blanc. */
  ribbon(points: readonly number[], width: number, heat: number, alpha?: number): void;
  end(): void;
  resize(width: number, height: number): void;
}
