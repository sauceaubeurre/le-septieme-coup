// Alma, fossoyeuse : large chapeau, long manteau, pelle dans le dos, liseré ivoire.
import { INK } from '../palette.ts';
import { cut, dot, fill, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const COAT = 'M -8 -35 C -4 -38 4 -38 8 -35 L 11 -23 L 16 -3 L 6 -7 L 1.5 -2 L 0 -7 L -1.5 -2 L -6 -7 L -16 -3 L -11 -23 Z';

export const ALMA_PIECES = {
  /** Pivot aux pieds. */
  shovel: {
    w: 46, h: 68, ax: 22, ay: 66,
    draw: (g) => {
      stroke(g, 'M -13 -6 L 11 -50', 3.4);
      stroke(g, 'M -18 -9 L -11 -3', 3);
      fill(g, 'M 8 -47 C 9 -59 16 -64 21 -61 C 23 -54 18 -48 12 -44 Z');
      stroke(g, 'M 10 -49 C 12 -57 16 -61 20 -60', 1.1, INK.ivory);
    },
  },
  coat: {
    w: 40, h: 44, ax: 20, ay: 41,
    draw: (g) => {
      g.save();
      g.translate(1.7, -1.3);
      fill(g, COAT, INK.ivory);
      g.restore();
      fill(g, COAT);
      fill(g, 'M -9 -8 L -2 -8 L -2 0 L -10 0 Z');
      fill(g, 'M 2 -8 L 9 -8 L 10 0 L 2 0 Z');
      cut(g, 'M -11 -21 L 11 -22', 1.8);
      stroke(g, 'M -11 -21 L 11 -22', 0.8, INK.ivory);
      cut(g, 'M 0 -18 L 0 -9', 1.4);
    },
  },
  /** Pivot à la nuque. */
  head: {
    w: 46, h: 32, ax: 23, ay: 24,
    draw: (g) => {
      dot(g, 0, -1, 6.4);
      fill(g, 'M -5.5 -2 C -5.5 6 5.5 6 5.5 -2 Z', INK.ivory);
      fill(g, 'M -10 -5 L -8 -18 C -4 -21 4 -21 8 -18 L 10 -5 Z');
      g.fillStyle = INK.black;
      g.beginPath();
      g.ellipse(0, -5, 20, 5.6, 0, 0, Math.PI * 2);
      g.fill();
      stroke(g, 'M -19.5 -4 C -12 2.4 12 2.4 19.5 -4', 1.5, INK.ivory);
      stroke(g, 'M -8.6 -9.5 C -4 -8 4 -8 8.6 -9.5', 2.4, INK.ivory);
      stroke(g, 'M -8 -18 C -4 -20.5 4 -20.5 8 -18', 1, INK.ivory);
    },
  },
  /** Bras et revolver, pivot à l'épaule, pointés vers +x. */
  arm: {
    w: 36, h: 18, ax: 5, ay: 8,
    draw: (g) => {
      stroke(g, 'M 0 0 L 11 0', 7.4, INK.ivory);
      stroke(g, 'M 0 0 L 11 0', 5.4);
      stroke(g, 'M 13 1 L 10 6', 3.4);
      stroke(g, 'M 15 -0.6 L 27 -0.6', 6, INK.ivory);
      stroke(g, 'M 15 -0.6 L 27 -0.6', 3.8);
      dot(g, 14, -0.4, 4.6, INK.ivory);
      dot(g, 14, -0.4, 3.4);
    },
  },
} satisfies Record<string, PieceDef>;
