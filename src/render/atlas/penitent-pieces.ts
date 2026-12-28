// Les pénitents en robe, le blindé et sa plaque, le duelliste et sa lame.
import { INK } from '../palette.ts';
import { cut, dot, fill, rivets, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const ROBE = 'M -9 -34 C -3 -37 3 -37 9 -34 C 14 -28 15 -18 18 -1 L 12.5 -4.5 L 9 0 L 4.5 -3.5 L 0 0 L -4.5 -3.5 L -9 0 L -12.5 -4.5 L -18 -1 C -15 -18 -14 -28 -9 -34 Z';
const HEAVY = 'M -13 -36 C -5 -40 5 -40 13 -36 C 22 -29 22 -17 24 -1 L 15 -4 L 8 0 L 0 -3 L -8 0 L -15 -4 L -24 -1 C -22 -17 -22 -29 -13 -36 Z';
const COAT = 'M -7 -37 L 7 -37 L 10 -22 L 18 0 L 7 -7 L 2 -17 L 0 -10 L -2 -17 L -7 -7 L -18 0 L -10 -22 Z';
const PLATE = 'M -18 -23 C -9 -28 9 -28 18 -23 L 18 7 C 15 17 7 23 0 27 C -7 23 -15 17 -18 7 Z';

export const PENITENT_PIECES = {
  robe: {
    w: 42, h: 42, ax: 21, ay: 39,
    draw: (g) => {
      fill(g, ROBE);
      cut(g, 'M -6 -23 L -9.5 -6', 1.9);
      cut(g, 'M 6 -23 L 9.5 -6', 1.9);
      cut(g, 'M -12 -18 C -4 -15.5 4 -15.5 12 -18', 1.7);
      dot(g, -13.5, -18, 3.4);
      dot(g, 13.5, -18, 3.4);
    },
  },
  heavyRobe: {
    w: 54, h: 46, ax: 27, ay: 43,
    draw: (g) => {
      fill(g, HEAVY);
      cut(g, 'M -16 -19 L 16 -19', 2.1);
      cut(g, 'M -8 -17 L -11 -5', 2);
      cut(g, 'M 8 -17 L 11 -5', 2);
      rivets(g, [[-15, -30], [-10, -33], [10, -33], [15, -30]], 1.4);
    },
  },
  /** Plaque de porte en guise de bouclier. Pivot au centre. */
  plate: {
    w: 42, h: 58, ax: 21, ay: 29,
    draw: (g) => {
      stroke(g, PLATE, 2.4, INK.ivory);
      fill(g, PLATE);
      stroke(g, 'M -13 -18 C -6 -21 6 -21 13 -18 L 13 6 C 10 13 5 17 0 20 C -5 17 -10 13 -13 6 Z', 1.3, INK.ivory);
      cut(g, 'M 0 -15 L 0 15', 3.4);
      cut(g, 'M -9 -6 L 9 -6', 3.4);
      rivets(g, [[-13, -13], [13, -13], [-10, 8], [10, 8]], 1.8);
    },
  },
  /** Bâton à crochet, pivot à la main, pointé vers +x. */
  staff: {
    w: 46, h: 22, ax: 9, ay: 14,
    draw: (g) => {
      stroke(g, 'M -6 0 L 27 0', 3.4);
      stroke(g, 'M 27 0 C 34 0 34 -9 27 -10', 3.2);
    },
  },
  duster: {
    w: 42, h: 44, ax: 21, ay: 41,
    draw: (g) => {
      fill(g, COAT);
      stroke(g, 'M -10 -38 L 0 -31 L 10 -38', 3);
      cut(g, 'M -10 -22 L 10 -22', 1.7);
      cut(g, 'M 0 -29 L 0 -15', 1.5);
    },
  },
  /** Chapeau plat posé sur la lanterne du duelliste. Pivot au bord. */
  flatHat: {
    w: 48, h: 18, ax: 24, ay: 13,
    draw: (g) => {
      fill(g, 'M -9 -1 L -8 -10 L 8 -10 L 9 -1 Z');
      g.fillStyle = INK.black;
      g.beginPath();
      g.ellipse(0, 0, 22, 3.8, 0, 0, Math.PI * 2);
      g.fill();
      cut(g, 'M -8.5 -3.4 L 8.5 -3.4', 1.4);
    },
  },
  saber: {
    w: 50, h: 22, ax: 8, ay: 13,
    draw: (g) => {
      stroke(g, 'M -4 0 L 4 0', 4.4);
      stroke(g, 'M 5 -6 L 5 6', 2.8);
      fill(g, 'M 6 -2 C 18 -3 30 -5 39 -11 L 35 -2 C 25 1.6 14 2.4 6 2 Z');
      stroke(g, 'M 8 1.2 C 19 0.4 29 -2 37 -9', 1.2, INK.ivory);
    },
  },
} satisfies Record<string, PieceDef>;
