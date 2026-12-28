// L'horizon de la Croix-Basse : château d'eau, chapelle, croix, éolienne, corbeaux. Encre lointaine, sous le soleil.
import { css, INK, mix, TONE } from '../palette.ts';
import { cut, dot, fill, stroke } from './pen.ts';
import type { PieceDef } from './pen.ts';

/** La même encre que les mesas : tout l'horizon est d'un seul pochoir. */
const FAR = css(mix(TONE.black, TONE.ground, 0.12));

const WHEEL = Array.from({ length: 10 }, (_, k) => {
  const [a, b] = [(k / 10) * Math.PI * 2, (k / 10) * Math.PI * 2 + 0.36];
  return `M 0 0 L ${(15 * Math.cos(a)).toFixed(1)} ${(15 * Math.sin(a)).toFixed(1)} L ${(15 * Math.cos(b)).toFixed(1)} ${(15 * Math.sin(b)).toFixed(1)} Z`;
}).join(' ');

export const SCENERY_PIECES = {
  waterTower: {
    w: 66, h: 114, ax: 33, ay: 110,
    draw: (g) => {
      for (const x of [-1, 1]) stroke(g, `M ${24 * x} 0 L ${17 * x} -64`, 3.4, FAR);
      for (const x of [-1, 1]) stroke(g, `M ${8 * x} 0 L ${6 * x} -64`, 2.2, FAR);
      for (const y of [-20, -44]) stroke(g, `M -21 ${y} L 21 ${y - 16} M 21 ${y} L -21 ${y - 16}`, 1.2, FAR);
      fill(g, 'M -23 -63 L 23 -63 L 21 -93 L -21 -93 Z', FAR);
      cut(g, 'M -22 -72 L 22 -72', 1.6);
      cut(g, 'M -21 -84 L 21 -84', 1.6);
      fill(g, 'M -26 -93 L 26 -93 L 0 -108 Z', FAR);
      stroke(g, 'M 22 -66 L 30 -52 L 30 -44', 2.2, FAR);
    },
  },
  chapel: {
    w: 62, h: 70, ax: 30, ay: 66,
    draw: (g) => {
      fill(g, 'M -28 0 L -28 -24 L -10 -38 L 8 -24 L 8 0 Z', FAR);
      fill(g, 'M 8 0 L 8 -40 L 24 -40 L 24 0 Z M 6 -40 L 16 -55 L 26 -40 Z', FAR);
      stroke(g, 'M 16 -55 L 16 -64 M 12.5 -61 L 19.5 -61', 1.8, FAR);
      // Une seule fenêtre allumée : on veille encore là-haut.
      fill(g, 'M -13 -10 L -13 -19 C -13 -24 -7 -24 -7 -19 L -7 -10 Z', INK.sun);
      stroke(g, 'M -10 -22 L -10 -10 M -13 -16 L -7 -16', 1, FAR);
      cut(g, 'M 16 -32 L 16 -28', 3.4);
    },
  },
  graveyard: {
    w: 84, h: 30, ax: 42, ay: 27,
    draw: (g) => {
      const crosses = [[-32, 17, -0.16], [-14, 23, 0.04], [6, 15, 0.2], [27, 20, -0.07]] as const;
      for (const [x, h, lean] of crosses) {
        const [tx, ty] = [x + Math.sin(lean) * h, -Math.cos(lean) * h];
        stroke(g, `M ${x} 0 L ${tx} ${ty}`, 2.8, FAR);
        stroke(g, `M ${tx - 6} ${ty + 6} L ${tx + 6} ${ty + 6 + lean * 8}`, 2.6, FAR);
      }
      fill(g, 'M -40 1 C -24 -5 16 -5 40 1 Z', FAR);
    },
  },
  windmast: {
    w: 34, h: 62, ax: 14, ay: 58,
    draw: (g) => {
      stroke(g, 'M -9 0 L -2 -50 M 9 0 L 2 -50', 2.4, FAR);
      for (const [y, w] of [[-10, 7.6], [-24, 5.6], [-37, 3.8]] as const) stroke(g, `M ${-w} ${y} L ${w - 1} ${y - 12} M ${w} ${y} L ${1 - w} ${y - 12}`, 1, FAR);
      fill(g, 'M 2 -52 L 17 -56 L 17 -46 L 2 -51 Z', FAR);
    },
  },
  windwheel: {
    w: 34, h: 34, ax: 17, ay: 17,
    draw: (g) => {
      fill(g, WHEEL, FAR);
      stroke(g, 'M 0 -15.5 A 15.5 15.5 0 1 1 -0.1 -15.5', 1.2, FAR);
      dot(g, 0, 0, 3, FAR);
    },
  },
  crow: {
    w: 26, h: 14, ax: 13, ay: 7,
    draw: (g) => {
      fill(g, 'M -12 -5 C -7 -5 -3 -3 0 1 C 3 -3 7 -5 12 -5 C 8 -2 5 1 2 4 L 0 6 L -2 4 C -5 1 -8 -2 -12 -5 Z');
      dot(g, 0, 2, 2.4);
    },
  },
} satisfies Record<string, PieceDef>;
