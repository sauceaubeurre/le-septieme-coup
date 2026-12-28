// Le peintre de secours : les mêmes formes, tracées directement en Canvas 2D.
import type { Atlas } from '../atlas/atlas.ts';
import type { Backdrop, Painter, Xform } from '../painter.ts';
import { css, mix, TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { paintGround2d } from './ground-2d.ts';
import { createTints } from './tint.ts';

export const createPainter2d = (g: CanvasRenderingContext2D, atlas: Atlas): Painter => {
  const tinted = createTints(atlas.canvas);
  let view: Xform;
  let back: Backdrop;

  const place = (camera: boolean): void => {
    g.setTransform(view.scale, 0, 0, view.scale,
      view.ox + (camera ? view.camX : 0) * view.scale, view.oy + (camera ? view.camY : 0) * view.scale);
  };
  const paint = (color: RGB, alpha: number): void => { g.fillStyle = css(color, alpha); g.strokeStyle = css(color, alpha); };

  return {
    begin(next, backdrop) {
      view = next;
      back = backdrop;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = css(TONE.black);
      g.fillRect(0, 0, view.width, view.height);
      place(true);
      g.save();
      g.beginPath();
      g.rect(0, 0, 1280, 720);
      g.clip();
      paintGround2d(g, back);
      g.restore();
    },
    layer(name) { place(name !== 'hud'); },
    resize() {},
    end() {},
    capsule(ax, ay, bx, by, r, color, alpha = 1, squash = 1, inner = 1e4) {
      const dx = bx - ax;
      const dy = (by - ay) / squash;
      const angle = Math.atan2(dy, dx);
      g.save();
      g.translate(ax, ay);
      g.scale(1, squash);
      g.rotate(angle);
      paint(color, alpha);
      g.beginPath();
      const length = Math.hypot(dx, dy);
      const width = Math.min(inner, r);
      const radius = inner < r ? r - width / 2 : r;
      g.arc(0, 0, radius, Math.PI / 2, -Math.PI / 2);
      g.arc(length, 0, radius, -Math.PI / 2, Math.PI / 2);
      g.closePath();
      if (inner < r) { g.lineWidth = width; g.stroke(); } else g.fill();
      g.restore();
    },
    arc(x, y, r0, r1, color, alpha = 1, o) {
      const mid = o?.mid ?? 0;
      const half = o?.half ?? Math.PI;
      g.save();
      g.translate(x, y);
      g.scale(1, o?.squash ?? 1);
      paint(color, o?.dots ? alpha * 0.55 : alpha);
      g.beginPath();
      if (half >= Math.PI) {
        g.arc(0, 0, r1, 0, Math.PI * 2);
        if (r0 > 0) g.arc(0, 0, r0, Math.PI * 2, 0, true);
      } else {
        g.arc(0, 0, r1, mid - half, mid + half);
        g.arc(0, 0, Math.max(0, r0), mid + half, mid - half, true);
        g.closePath();
      }
      g.fill('evenodd');
      g.restore();
    },
    poly(points, color, alpha = 1) {
      paint(color, alpha);
      g.beginPath();
      for (let i = 0; i < points.length; i += 2) g.lineTo(points[i]!, points[i + 1]!);
      g.closePath();
      g.fill();
    },
    sprite(id, x, y, o) {
      const s = atlas.slot(id);
      const tint = o?.tint ?? (back.negative > 0.4 ? TONE.ivory : undefined);
      const source = tint ? tinted(tint) : atlas.canvas;
      g.save();
      g.translate(x, y);
      g.rotate(o?.rot ?? 0);
      g.scale(o?.sx ?? 1, o?.sy ?? 1);
      g.globalAlpha = o?.alpha ?? 1;
      g.drawImage(source, s.x, s.y, s.sw, s.sh, -s.ax, -s.ay, s.w, s.h);
      g.restore();
    },
    ribbon(points, width, heat, alpha = 1) {
      const n = points.length / 2;
      g.lineCap = 'round';
      for (let i = 1; i < n; i++) {
        const t = i / (n - 1);
        const hot = heat === 0 ? TONE.lead : mix(mix(TONE.ivory, TONE.sun, Math.min(1, t * 2.5)), TONE.copper, t);
        g.strokeStyle = css(hot, alpha * (1 - t * t * 0.8));
        g.lineWidth = width * (1 - 0.7 * t);
        g.beginPath();
        g.moveTo(points[i * 2 - 2]!, points[i * 2 - 1]!);
        g.lineTo(points[i * 2]!, points[i * 2 + 1]!);
        g.stroke();
      }
    },
  };
};
