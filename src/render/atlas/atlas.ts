// Range les pièces dans une seule image, dessinée une fois au démarrage.
import { PIECES } from './pieces.ts';
import type { PieceId } from './pieces.ts';

/** Pixels de l'atlas par px de vue : assez net jusqu'en 1440p. */
const SCALE = 2;
const WIDTH = 1024;
const GAP = 8;

export interface Slot { x: number; y: number; sw: number; sh: number; w: number; h: number; ax: number; ay: number }
export interface Atlas { canvas: HTMLCanvasElement; slot: (id: PieceId) => Slot }

export const buildAtlas = (): Atlas => {
  const ids = (Object.keys(PIECES) as PieceId[]).sort((a, b) => PIECES[b].h - PIECES[a].h);
  const slots = new Map<PieceId, Slot>();
  let x = GAP;
  let y = GAP;
  let row = 0;
  for (const id of ids) {
    const p = PIECES[id];
    const grow = p.grow ?? 1;
    const sw = Math.ceil(p.w * SCALE * grow);
    const sh = Math.ceil(p.h * SCALE * grow);
    if (x + sw + GAP > WIDTH) {
      x = GAP;
      y += row + GAP;
      row = 0;
    }
    slots.set(id, { x, y, sw, sh, w: sw / SCALE, h: sh / SCALE, ax: p.ax * grow, ay: p.ay * grow });
    x += sw + GAP;
    row = Math.max(row, sh);
  }
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = y + row + GAP;
  const g = canvas.getContext('2d')!;
  for (const [id, s] of slots) {
    const p = PIECES[id];
    g.save();
    g.beginPath();
    g.rect(s.x, s.y, s.sw, s.sh);
    g.clip();
    g.translate(s.x + s.ax * SCALE, s.y + s.ay * SCALE);
    g.scale(SCALE * (p.grow ?? 1), SCALE * (p.grow ?? 1));
    p.draw(g);
    g.restore();
  }
  return { canvas, slot: (id) => slots.get(id)! };
};
