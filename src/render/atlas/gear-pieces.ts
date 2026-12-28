// La masse et le grand bouclier du Prélat, le train du fond, l'éclair du tir.
import { INK } from '../palette.ts';
import { cut, dot, fill, rivets, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

const TOWER = 'M -31 -34 C -17 -52 17 -52 31 -34 L 31 30 C 21 45 9 51 0 54 C -9 51 -21 45 -31 30 Z';

export const GEAR_PIECES = {
  /** Pivot à la poignée, pointée vers +x. */
  mace: {
    w: 96, h: 44, ax: 14, ay: 22,
    draw: (g) => {
      stroke(g, 'M -8 0 L 52 0', 6.5);
      cut(g, 'M -2 -4 L -2 4 M 6 -4 L 6 4', 1.6);
      fill(g, 'M 52 -12 L 60 -20 L 66 -12 L 78 -10 L 74 0 L 78 10 L 66 12 L 60 20 L 52 12 L 46 0 Z');
      dot(g, 62, 0, 12);
      rivets(g, [[62, -6], [57, 4], [68, 4]], 2);
      stroke(g, 'M 56 -11 C 61 -14 67 -12 70 -8', 1.3, INK.ivory);
    },
  },
  /** Plus grand qu'Alma. Pivot au centre. */
  tower: {
    w: 70, h: 112, ax: 35, ay: 56,
    draw: (g) => {
      stroke(g, TOWER, 3, INK.ivory);
      fill(g, TOWER);
      stroke(g, 'M -25 -31 C -13 -44 13 -44 25 -31 L 25 28 C 16 39 7 44 0 46 C -7 44 -16 39 -25 28 Z', 1.6, INK.ivory);
      cut(g, 'M 0 -34 L 0 36', 6.5);
      cut(g, 'M -18 -12 L 18 -12', 6.5);
      rivets(g, [[-19, -28], [19, -28], [-19, 2], [19, 2], [-16, 28], [16, 28]], 2.5);
    },
  },
  /** Pivot à l'avant des roues, posée sur l'horizon. */
  loco: {
    w: 250, h: 92, ax: 246, ay: 88,
    draw: (g) => {
      fill(g, 'M -210 -58 L -160 -58 L -160 -76 L -214 -76 Z');
      fill(g, 'M -206 -60 L -164 -60 L -164 -14 L -206 -14 Z');
      fill(g, 'M -164 -50 L -40 -50 C -28 -50 -22 -40 -22 -32 C -22 -24 -28 -16 -40 -16 L -164 -16 Z');
      fill(g, 'M -68 -50 L -72 -74 L -80 -84 L -38 -84 L -46 -74 L -50 -50 Z');
      fill(g, 'M -122 -50 C -122 -66 -96 -66 -96 -50 Z');
      fill(g, 'M -28 -24 L -2 -2 L -44 -2 Z');
      fill(g, 'M -244 -44 L -214 -44 L -214 -12 L -244 -12 Z');
      fill(g, 'M -246 -14 L -10 -14 L -10 -8 L -246 -8 Z');
      cut(g, 'M -196 -52 L -174 -52 L -174 -38 L -196 -38 Z', 2);
      cut(g, 'M -150 -48 L -150 -18 M -112 -48 L -112 -18 M -84 -48 L -84 -18', 2);
      for (const [x, r] of [[-230, 9], [-190, 15], [-146, 15], [-102, 15], [-58, 9], [-32, 9]] as const) {
        dot(g, x, -r, r);
        cut(g, `M ${x - r * 0.6} ${-r} L ${x + r * 0.6} ${-r} M ${x} ${-r * 1.6} L ${x} ${-r * 0.4}`, 1.6);
      }
    },
  },
  /** Une voiture de voyageurs : fenêtres allumées, lanterneau. Pivot à l'avant des roues, au ras du rail. */
  coach: {
    w: 148, h: 80, ax: 140, ay: 74,
    draw: (g) => {
      fill(g, 'M -130 -14 L -130 -54 C -122 -62 -104 -62 -96 -62 L -34 -62 C -26 -62 -12 -62 -4 -54 L -4 -14 Z');
      fill(g, 'M -108 -62 L -102 -70 L -30 -70 L -24 -62 Z');
      fill(g, 'M -136 -16 L 3 -16 L 3 -10 L -136 -10 Z');
      for (let x = -120; x < -20; x += 23) {
        fill(g, `M ${x} -45 L ${x + 13} -45 L ${x + 13} -30 L ${x} -30 Z`, INK.sun);
        stroke(g, `M ${x + 6.5} -45 L ${x + 6.5} -30`, 1.6);
      }
      for (const x of [-114, -94, -40, -20]) dot(g, x, -7, 7);
    },
  },
  /** Éclair de bouche, pointé vers +x. */
  muzzle: {
    w: 52, h: 34, ax: 6, ay: 17,
    draw: (g) => {
      fill(g, 'M 0 0 L 9 -6 L 10 -15 L 17 -6 L 44 0 L 17 6 L 10 15 L 9 6 Z', INK.ivory);
      fill(g, 'M 3 0 L 12 -4 L 30 0 L 12 4 Z', INK.sun);
    },
  },
} satisfies Record<string, PieceDef>;
