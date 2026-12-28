// Le Sonneur, sa potence et sa cloche ; le Thuriféraire, sa chape et son encensoir ; la pelle brandie.
import { INK } from '../palette.ts';
import { cut, dot, fill, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const BELL = 'M -5 4 C -9 5 -10 11 -11 18 C -11.6 23 -14 26 -16 29 L 16 29 C 14 26 11.6 23 11 18 C 10 11 9 5 5 4 Z';
const CASSOCK = 'M -6 -36 C -2 -38.5 2 -38.5 6 -36 L 8.5 -23 L 12 -1 L 6.5 -4 L 2.5 0 L -2.5 -4 L -6.5 0 L -12 -1 L -8.5 -23 Z';
const COPE = 'M -7 -36 C -3 -38.5 3 -38.5 7 -36 C 16 -30 22 -14 23 -1 L 15 -3 L 9 0 L 5 -2 L 0 -20 L -5 -2 L -9 0 '
  + 'L -15 -3 L -23 -1 C -22 -14 -16 -30 -7 -36 Z';
const BLADE = 'M 40 -8 C 52 -10 62 -6 66 0 C 62 6 52 10 40 8 C 43 4 43 -4 40 -8 Z';

export const CROIX_PIECES = {
  /** Pivot à l'anse, en haut : elle se balance. Un liseré d'ivoire la détache du Sonneur. */
  bell: {
    w: 36, h: 40, ax: 18, ay: 3,
    draw: (g) => {
      stroke(g, BELL, 3, INK.ivory);
      fill(g, BELL);
      stroke(g, 'M -2.5 4 C -4 -2 4 -2 2.5 4', 2.6);
      cut(g, 'M -8 10.5 C -3 12.5 3 12.5 8 10.5', 1.8);
      stroke(g, 'M -13 24.5 C -5 26.5 5 26.5 13 24.5', 1.5, INK.ivory);
      stroke(g, 'M 0 29 L 0 31', 2.4);
      dot(g, 0, 33, 3.4);
    },
  },
  /** Soutane étroite, ceinte d'une corde. Pivot aux pieds. */
  cassock: {
    w: 30, h: 42, ax: 15, ay: 39,
    draw: (g) => {
      fill(g, CASSOCK);
      cut(g, 'M -9 -20 L 9 -20', 2.4);
      stroke(g, 'M -8.5 -20 L 8.5 -20', 1.2, INK.ivory);
      stroke(g, 'M 3 -19 C 5 -15 6 -12 7 -8', 1.3, INK.ivory);
      dot(g, 7, -7, 1.7, INK.ivory);
      cut(g, 'M 0 -33 L 0 -23', 1.6);
    },
  },
  /** La potence sur son dos, le bras vers +x. Pivot aux pieds. */
  yoke: {
    w: 46, h: 88, ax: 10, ay: 84,
    draw: (g) => {
      stroke(g, 'M -4 -5 L -4 -78', 4.4);
      stroke(g, 'M -8 -78 L 29 -78', 4.2);
      stroke(g, 'M -4 -63 L 10 -77', 3);
      dot(g, 29, -78, 2.8);
      stroke(g, 'M -5.4 -72 L -5.4 -44', 0.9, INK.ivory);
    },
  },
  /** Chape évasée, fendue devant : les deux bandes de l'étole se lisent de loin. Pivot aux pieds. */
  cope: {
    w: 50, h: 42, ax: 25, ay: 40,
    draw: (g) => {
      fill(g, COPE);
      for (const x of [-1, 1]) {
        stroke(g, `M ${4 * x} -35 C ${5.5 * x} -24 ${7 * x} -14 ${9.5 * x} -5`, 3.8, INK.ivory);
        stroke(g, `M ${11 * x} -9 L ${7 * x} -10 M ${9.4 * x} -11.6 L ${8.6 * x} -7.4`, 1.3);
      }
    },
  },
  /** Barrette carrée, posée sur la lanterne : rien de pointu. Pivot au bord. */
  biretta: {
    w: 24, h: 18, ax: 12, ay: 15,
    draw: (g) => {
      fill(g, 'M -8 1 L -9 -7 L 9 -7 L 8 1 Z M -9 -7 L -6.5 -11 L -3.5 -7 Z M -2 -7 L 0 -11.5 L 2 -7 Z M 3.5 -7 L 6.5 -11 L 9 -7 Z');
      dot(g, 0, -11.5, 2.4);
      stroke(g, 'M -8.2 -2.4 L 8.2 -2.4', 1.2, INK.ivory);
    },
  },
  /** L'encensoir, pivot à l'anneau : couvercle percé, coupe ronde, pied. */
  censer: {
    w: 26, h: 29, ax: 13, ay: 3,
    draw: (g) => {
      stroke(g, 'M -2.5 4 C -3.5 -2 3.5 -2 2.5 4', 1.8);
      fill(g, 'M -8.5 11 C -8.5 3 8.5 3 8.5 11 Z');
      fill(g, 'M -10.5 11 L 10.5 11 C 10.5 18 5.5 21.5 0 21.5 C -5.5 21.5 -10.5 18 -10.5 11 Z');
      fill(g, 'M -4.5 21 L 4.5 21 L 6.5 24.5 L -6.5 24.5 Z');
      stroke(g, 'M -10.5 11 L 10.5 11', 1.9, INK.ivory);
      for (const [x, y] of [[-4, 8], [0, 6.8], [4, 8]] as const) dot(g, x, y, 1.3, INK.ivory);
    },
  },
  /** La pelle en main pendant le coup : manche et fer vers +x, pivot à la poignée. */
  spade: {
    w: 76, h: 24, ax: 8, ay: 12,
    draw: (g) => {
      stroke(g, 'M -5 0 L 44 0', 5.8, INK.ivory);
      stroke(g, 'M -5 0 L 44 0', 3.6);
      stroke(g, 'M -5 -4.5 L -5 4.5', 3.2);
      stroke(g, BLADE, 2.8, INK.ivory);
      fill(g, BLADE);
      stroke(g, 'M 46 -5 C 54 -6 60 -4 63 0', 1.2, INK.ivory);
    },
  },
} satisfies Record<string, PieceDef>;
