// Les formes du peintre, traduites en sommets. Les bords sont calculés par le shader.
import type { Painter } from '../painter.ts';
import type { Batch } from './batch.ts';

type Shapes = Pick<Painter, 'capsule' | 'arc' | 'poly' | 'sprite' | 'ribbon'>;

export const createShapes = (batch: Batch): Shapes => ({
  capsule(ax, ay, bx, by, radius, color, alpha = 1, squash = 1, inner = 1e4) {
    const gy = ay / squash;
    const dx = bx - ax;
    const dy = by / squash - gy;
    const length = Math.hypot(dx, dy);
    const ux = length > 1e-6 ? dx / length : 1;
    const uy = length > 1e-6 ? dy / length : 0;
    const pad = radius + 2;
    batch.style(color, alpha, 4, length, radius, inner);
    const corner = (along: number, across: number): number[] =>
      [ax + ux * along - uy * across, (gy + uy * along + ux * across) * squash, along, across];
    batch.quad([...corner(-pad, -pad), ...corner(length + pad, -pad), ...corner(length + pad, pad), ...corner(-pad, pad)]);
  },

  arc(x, y, r0, r1, color, alpha = 1, o) {
    const squash = o?.squash ?? 1;
    const mid = o?.mid ?? 0;
    const half = o?.half ?? Math.PI;
    const cos = Math.cos(mid);
    const sin = Math.sin(mid);
    const pad = r1 + 2;
    batch.style(color, alpha, o?.dots ? 5 : 3, r1, r0, half);
    const corner = (u: number, v: number): number[] => [x + u * cos - v * sin, y + (u * sin + v * cos) * squash, u, v];
    // Un secteur étroit n'occupe que l'avant de sa boîte : on évite de peindre des pixels vides.
    const back = half < Math.PI / 2 ? -2 : -pad;
    const side = half < Math.PI / 2 ? r1 * Math.sin(half) + 3 : pad;
    batch.quad([...corner(back, -side), ...corner(pad, -side), ...corner(pad, side), ...corner(back, side)]);
  },

  poly(points, color, alpha = 1) {
    batch.style(color, alpha, 0);
    for (let i = 2; i + 3 < points.length; i += 2) {
      batch.triangle(points[0]!, points[1]!, points[i]!, points[i + 1]!, points[i + 2]!, points[i + 3]!);
    }
  },

  sprite(id, x, y, o) {
    const s = batch.atlas.slot(id);
    const width = batch.atlas.canvas.width;
    const height = batch.atlas.canvas.height;
    const sx = o?.sx ?? 1;
    const sy = o?.sy ?? 1;
    const cos = Math.cos(o?.rot ?? 0);
    const sin = Math.sin(o?.rot ?? 0);
    const alpha = o?.alpha ?? 1;
    if (o?.tint) batch.style(o.tint, alpha, 2);
    else batch.style([1, 1, 1], alpha, 1);
    const corner = (cx: number, cy: number, u: number, v: number): number[] => {
      const lx = (cx - s.ax) * sx;
      const ly = (cy - s.ay) * sy;
      return [x + lx * cos - ly * sin, y + lx * sin + ly * cos, (s.x + u * s.sw) / width, (s.y + v * s.sh) / height];
    };
    batch.quad([...corner(0, 0, 0, 0), ...corner(s.w, 0, 1, 0), ...corner(s.w, s.h, 1, 1), ...corner(0, s.h, 0, 1)]);
  },

  ribbon(points, width, heat, alpha = 1) {
    const n = points.length / 2;
    if (n < 2) return;
    batch.style([1, 1, 1], alpha, 0, heat);
    const edge = (i: number): number[] => {
      const prev = Math.max(0, i - 1);
      const next = Math.min(n - 1, i + 1);
      let dx = points[next * 2]! - points[prev * 2]!;
      let dy = points[next * 2 + 1]! - points[prev * 2 + 1]!;
      const length = Math.hypot(dx, dy) || 1;
      dx /= length;
      dy /= length;
      const t = i / (n - 1);
      const w = (width / 2) * (1 - 0.7 * t);
      const x = points[i * 2]!;
      const y = points[i * 2 + 1]!;
      return [x - dy * w, y + dx * w, t, -1, x + dy * w, y - dx * w, t, 1];
    };
    let previous = edge(0);
    for (let i = 1; i < n; i++) {
      const current = edge(i);
      batch.quad([...previous.slice(0, 4), ...current.slice(0, 4), ...current.slice(4), ...previous.slice(4)], true);
      previous = current;
    }
  },
});
