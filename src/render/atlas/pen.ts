// La boîte à outils du pochoir : aplats, ponts découpés, rivets, trame de points.
import { INK } from '../palette.ts';

export type Pen = CanvasRenderingContext2D;

/** `grow` agrandit la pièce sans toucher à son tracé. */
export interface PieceDef { w: number; h: number; ax: number; ay: number; grow?: number; draw: (g: Pen) => void }

export const fill = (g: Pen, d: string, color: string = INK.black): void => {
  g.fillStyle = color;
  g.fill(new Path2D(d));
};

export const stroke = (g: Pen, d: string, width: number, color: string = INK.black): void => {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.stroke(new Path2D(d));
};

export const dot = (g: Pen, x: number, y: number, r: number, color: string = INK.black): void => {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
};

/** Pont de pochoir : on découpe l'aplat, le sol apparaît au travers. */
export const cut = (g: Pen, d: string, width: number): void => {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  stroke(g, d, width);
  g.restore();
};

export const punch = (g: Pen, d: string): void => {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  fill(g, d);
  g.restore();
};

export const rivets = (g: Pen, points: readonly (readonly [number, number])[], r = 1.5): void => {
  for (const [x, y] of points) {
    dot(g, x + 0.5, y + 0.7, r + 0.4);
    dot(g, x, y, r, INK.ivory);
  }
};

/** Trame sérigraphiée : de petits trous réguliers dans le bas d'une silhouette, en quinconce. */
export const screen = (g: Pen, d: string, x0: number, y0: number, x1: number, y1: number, step = 4.2): void => {
  g.save();
  g.clip(new Path2D(d));
  g.globalCompositeOperation = 'destination-out';
  for (let row = 0, y = y0; y <= y1; y += step * 0.87, row++) {
    const grow = Math.min(1, (y - y0) / Math.max(1, y1 - y0));
    for (let x = x0 + (row % 2) * (step / 2); x <= x1; x += step) dot(g, x, y, 0.35 + grow * 0.65);
  }
  g.restore();
};
