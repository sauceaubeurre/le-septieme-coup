// Le Prélat de fer : armure de l'épave, cornes, pétales de cuirasse, fournaise au cœur.
import { INK } from '../palette.ts';
import { cut, dot, fill, punch, rivets, screen, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const SKIRT = 'M -34 -46 L 34 -46 L 46 -2 L 31 -7 L 22 0 L 9 -6 L 0 0 L -9 -6 L -22 0 L -31 -7 L -46 -2 Z';
const TORSO = 'M -36 -26 C -22 -36 22 -36 36 -26 L 31 25 C 15 34 -15 34 -31 25 Z';

export const PRELATE_PIECES = {
  skirt: {
    w: 100, h: 56, ax: 50, ay: 52,
    draw: (g) => {
      fill(g, SKIRT);
      cut(g, 'M -38 -31 L 38 -31', 2.4);
      cut(g, 'M -43 -17 L 43 -17', 2.4);
      cut(g, 'M -13 -30 L -17 -7', 2.2);
      cut(g, 'M 13 -30 L 17 -7', 2.2);
      screen(g, SKIRT, -46, -10, 46, -1, 6);
      rivets(g, [[-28, -39], [-14, -39], [0, -39], [14, -39], [28, -39]], 2);
      dot(g, -30, -15, 14);
      cut(g, 'M -41 -15 L -19 -15 M -30 -26 L -30 -4 M -38 -23 L -22 -7 M -22 -23 L -38 -7', 2);
      dot(g, -30, -15, 5);
      dot(g, -30, -15, 1.8, INK.ivory);
    },
  },
  /** Pivot au centre du torse, là où s'ouvre la corolle. */
  torso: {
    w: 82, h: 74, ax: 41, ay: 37,
    draw: (g) => {
      fill(g, TORSO);
      cut(g, 'M -34 15 C -14 23 14 23 34 15', 2.2);
      rivets(g, [[-27, -22], [0, -28], [27, -22], [-24, 23], [24, 23], [-29, 1], [29, 1]], 2.2);
      punch(g, 'M -17 0 A 17 17 0 1 0 17 0 A 17 17 0 1 0 -17 0 Z');
    },
  },
  /** La cuirasse fermée : d'un seul tenant, six coutures qui annoncent la corolle. */
  cuirass: {
    w: 64, h: 64, ax: 32, ay: 32,
    draw: (g) => {
      const plate = 'M -26 -19 C -13 -29 13 -29 26 -19 L 24 15 C 13 29 -13 29 -24 15 Z';
      fill(g, plate);
      cut(g, 'M 0 -25 L 0 -9 M 0 9 L 0 25 M -23 -13 L -8 -5 M 8 5 L 22 13 M 23 -13 L 8 -5 M -8 5 L -22 13', 1.6);
      stroke(g, 'M -24 -18 C -12 -27 12 -27 24 -18', 1.4, INK.ivory);
      stroke(g, 'M -8 0 A 8 8 0 1 0 8 0 A 8 8 0 1 0 -8 0 Z', 2, INK.ivory);
      dot(g, 0, 0, 3, INK.ivory);
    },
  },
  furnace: {
    w: 46, h: 46, ax: 23, ay: 23,
    draw: (g) => {
      const fire = g.createRadialGradient(0, 0, 1, 0, 0, 21);
      fire.addColorStop(0, INK.ivory);
      fire.addColorStop(0.45, INK.sun);
      fire.addColorStop(1, 'rgba(244,163,64,0)');
      g.fillStyle = fire;
      g.fillRect(-23, -23, 46, 46);
      stroke(g, 'M -14 -6 L 14 -6 M -15 2 L 15 2 M -12 10 L 12 10', 2.2);
    },
  },
  /** Un pétale de cuirasse, du cœur vers +x. */
  petal: {
    w: 36, h: 34, ax: 6, ay: 17,
    draw: (g) => {
      const shape = 'M 1 -3 L 20 -14 C 28 -8 28 8 20 14 L 1 3 Z';
      fill(g, shape);
      stroke(g, 'M 20 -14 C 28 -8 28 8 20 14', 1.6, INK.ivory);
      stroke(g, 'M 5 0 L 17 0', 1, INK.ivory);
      dot(g, 20, 0, 1.8, INK.ivory);
    },
  },
  pauldron: {
    w: 42, h: 52, ax: 21, ay: 31,
    draw: (g) => {
      fill(g, 'M -7 -13 L 0 -30 L 7 -13 Z');
      dot(g, 0, 0, 18);
      cut(g, 'M -14 4 C -7 11 7 11 14 4', 2.2);
      rivets(g, [[-9, -7], [0, -10], [9, -7]], 1.7);
    },
  },
  /** Pivot au centre du heaume. */
  helm: {
    w: 42, h: 46, ax: 21, ay: 25,
    draw: (g) => {
      fill(g, 'M -16 15 L -18 -6 C -15 -22 15 -22 18 -6 L 16 15 C 5 20 -5 20 -16 15 Z');
      punch(g, 'M -12 -6 L 12 -6 L 11 6 L -11 6 Z');
      cut(g, 'M 0 -20 L 0 -9', 2.6);
      cut(g, 'M -5 -15 L 5 -15', 2.6);
      cut(g, 'M -7 11 L -7 12 M 0 12 L 0 13 M 7 11 L 7 12', 2.2);
      stroke(g, 'M -12 -7 L 12 -7', 1.2, INK.ivory);
    },
  },
  horns: {
    w: 100, h: 56, ax: 50, ay: 48,
    draw: (g) => {
      fill(g, 'M -13 -8 C -30 -9 -42 -20 -44 -44 C -34 -30 -24 -23 -11 -20 Z');
      fill(g, 'M 13 -8 C 30 -9 42 -20 44 -44 C 34 -30 24 -23 11 -20 Z');
      stroke(g, 'M -42 -40 C -39 -26 -30 -16 -16 -12', 1.5, INK.ivory);
      stroke(g, 'M 42 -40 C 39 -26 30 -16 16 -12', 1.5, INK.ivory);
    },
  },
} satisfies Record<string, PieceDef>;
