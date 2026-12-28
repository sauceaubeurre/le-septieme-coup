// La lanterne de chemin de fer qui tient lieu de visage. Le verre est à part : il change d'encre.
import { INK } from '../palette.ts';
import { cut, fill, punch, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const CAP = 'M -11 -9 L 11 -9 L 6.5 -15 L -6.5 -15 Z';
const BODY = 'M -10 -9 L 10 -9 L 8.5 10 L -8.5 10 Z';

const frame = (g: CanvasRenderingContext2D): void => {
  stroke(g, 'M -4 -15 C -6 -23 6 -23 4 -15', 2.2);
  fill(g, CAP);
  fill(g, BODY);
  fill(g, 'M -10.5 9 L 10.5 9 L 9 13 L -9 13 Z');
};

export const LANTERN_PIECES = {
  /** Cadre vu de face : le verre se voit au travers. Pivot au centre du verre. */
  lantern: {
    w: 28, h: 40, ax: 14, ay: 24,
    draw: (g) => {
      frame(g);
      punch(g, 'M -6.5 -6.5 L 6.5 -6.5 L 6 7 L -6 7 Z');
      stroke(g, 'M 0 -7 L 0 8', 1.5);
      stroke(g, 'M -7 0.5 L 7 0.5', 1.5);
      stroke(g, 'M -6.5 -9.5 L 6.5 -9.5', 0.9, INK.ivory);
    },
  },
  /** Vue de dos : deux fentes seulement. */
  lanternBack: {
    w: 28, h: 40, ax: 14, ay: 24,
    draw: (g) => {
      frame(g);
      cut(g, 'M -3.5 -4 L -3.5 5', 1.6);
      cut(g, 'M 3.5 -4 L 3.5 5', 1.6);
    },
  },
  glass: {
    w: 18, h: 18, ax: 9, ay: 9,
    draw: (g) => fill(g, 'M -7 -7 L 7 -7 L 6.5 7.5 L -6.5 7.5 Z', '#ffffff'),
  },
  /** Halo du verre, teinté à l'affichage. */
  glow: {
    w: 56, h: 56, ax: 28, ay: 28,
    draw: (g) => {
      const fade = g.createRadialGradient(0, 0, 2, 0, 0, 27);
      fade.addColorStop(0, 'rgba(255,255,255,0.85)');
      fade.addColorStop(0.35, 'rgba(255,255,255,0.35)');
      fade.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = fade;
      g.fillRect(-28, -28, 56, 56);
    },
  },
} satisfies Record<string, PieceDef>;
