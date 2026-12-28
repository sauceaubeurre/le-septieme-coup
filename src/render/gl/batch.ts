// Accumule les sommets d'une image, rangés par calque et par programme.
import type { Atlas } from '../atlas/atlas.ts';
import type { Layer } from '../painter.ts';
import type { RGB } from '../palette.ts';

/** x, y, u, v, r, g, b, a, puis mode et trois paramètres. */
export const FLOATS = 12;
export interface Range { ribbon: boolean; layer: Layer; first: number; count: number }

export const createBatch = (atlas: Atlas) => {
  let data = new Float32Array(FLOATS * 6 * 4096);
  let used = 0;
  const ranges: Range[] = [];
  let layer: Layer = 'floor';
  let r = 0, g = 0, b = 0, a = 1;
  let mode = 0, p1 = 0, p2 = 0, p3 = 0;

  const vertex = (x: number, y: number, u: number, v: number): void => {
    if (used + FLOATS > data.length) {
      const grown = new Float32Array(data.length * 2);
      grown.set(data);
      data = grown;
    }
    data[used++] = x; data[used++] = y; data[used++] = u; data[used++] = v;
    data[used++] = r; data[used++] = g; data[used++] = b; data[used++] = a;
    data[used++] = mode; data[used++] = p1; data[used++] = p2; data[used++] = p3;
  };

  /** Fixe l'encre (prémultipliée) et la forme des sommets à venir. */
  const style = (color: RGB, alpha: number, m: number, q1 = 0, q2 = 0, q3 = 0): void => {
    r = color[0] * alpha; g = color[1] * alpha; b = color[2] * alpha; a = alpha;
    mode = m; p1 = q1; p2 = q2; p3 = q3;
  };

  const open = (ribbon: boolean): Range => {
    let last = ranges[ranges.length - 1];
    if (!last || last.ribbon !== ribbon || last.layer !== layer) {
      last = { ribbon, layer, first: used / FLOATS, count: 0 };
      ranges.push(last);
    }
    return last;
  };

  /** Quatre coins dans le sens horaire : x, y, u, v. */
  const quad = (c: readonly number[], ribbon = false): void => {
    const range = open(ribbon);
    for (const i of [0, 1, 2, 0, 2, 3]) vertex(c[i * 4]!, c[i * 4 + 1]!, c[i * 4 + 2]!, c[i * 4 + 3]!);
    range.count += 6;
  };

  const triangle = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number): void => {
    const range = open(false);
    vertex(ax, ay, 0, 0); vertex(bx, by, 0, 0); vertex(cx, cy, 0, 0);
    range.count += 3;
  };

  return {
    atlas,
    ranges,
    style,
    quad,
    triangle,
    reset(): void { used = 0; ranges.length = 0; layer = 'floor'; },
    setLayer(next: Layer): void { layer = next; },
    vertices: (): Float32Array => data.subarray(0, used),
  };
};
export type Batch = ReturnType<typeof createBatch>;
