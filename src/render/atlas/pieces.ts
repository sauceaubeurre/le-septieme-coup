// Toutes les pièces dessinées au démarrage.
import { ALMA_PIECES } from './alma-pieces.ts';
import { CROIX_PIECES } from './croix-pieces.ts';
import { GEAR_PIECES } from './gear-pieces.ts';
import { LANTERN_PIECES } from './lantern-pieces.ts';
import { PENITENT_PIECES } from './penitent-pieces.ts';
import type { PieceDef } from './pen.ts';
import { PRELATE_PIECES } from './prelate-pieces.ts';
import { SCENERY_PIECES } from './scenery-pieces.ts';

const ALL = { ...ALMA_PIECES, ...LANTERN_PIECES, ...PENITENT_PIECES, ...PRELATE_PIECES, ...GEAR_PIECES, ...CROIX_PIECES, ...SCENERY_PIECES };

/** Alma domine un peu la procession ; la procession dépasse son cercle au sol. */
const GROWTH: [Record<string, PieceDef>, number][] = [
  [ALMA_PIECES, 1.16], [LANTERN_PIECES, 1.12], [PENITENT_PIECES, 1.12], [CROIX_PIECES, 1.12],
];
for (const [group, grow] of GROWTH) for (const piece of Object.values(group)) piece.grow = grow;

export type PieceId = keyof typeof ALL;
export const PIECES: Record<PieceId, PieceDef> = ALL;
