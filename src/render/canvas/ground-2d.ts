// Le ciel et le quai quand WebGL2 manque : les mêmes aplats, sans grain de shader.
import type { Backdrop } from '../painter.ts';
import { css, mix, TONE } from '../palette.ts';

export const paintGround2d = (g: CanvasRenderingContext2D, back: Backdrop): void => {
  const { black, ground, sun } = TONE;
  [[0, 58, 0.2], [58, 112, 0.42], [112, 180, 0.66]].forEach(([top, bottom, k]) => {
    g.fillStyle = css(mix(black, ground, k!));
    g.fillRect(0, top!, 1280, bottom! - top!);
  });
  const cy = 205 - 90 * back.rise;
  g.save();
  g.beginPath();
  g.rect(0, 0, 1280, 180);
  g.clip();
  g.fillStyle = css(mix(sun, ground, 0.2));
  g.beginPath();
  g.arc(930, cy, 108, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = css(mix(black, ground, 0.66));
  for (let y = cy - 40, gap = 2; y < 180; y += 19, gap = Math.min(8, gap + 1.2)) g.fillRect(810, y, 240, gap);
  g.fillStyle = css(mix(black, ground, 0.12));
  for (const [x, top, base, h] of [[450, 80, 170, 58], [610, 24, 120, 30], [760, 26, 120, 46], [1170, 70, 170, 74]] as const) {
    g.beginPath();
    g.moveTo(x - base, 180);
    g.lineTo(x - top, 180 - h);
    g.lineTo(x + top, 180 - h);
    g.lineTo(x + base, 180);
    g.fill();
  }
  g.restore();
  g.fillStyle = css(ground);
  g.fillRect(0, 180, 1280, 540);
  for (let row = 0; row < 12; row++) {
    const y = 180 + row * 46;
    g.fillStyle = css(mix(ground, black, 0.3));
    g.fillRect(0, y, 1280, 2);
    for (let x = (row * 173) % 430; x < 1280; x += 430) g.fillRect(x, y, 2, Math.min(46, 720 - y));
  }
  g.fillStyle = css(black);
  g.fillRect(0, 178, 1280, 6);
  g.fillStyle = css(black, 0.55);
  g.fillRect(0, 180, 7, 540);
  g.fillRect(1273, 180, 7, 540);
  g.fillRect(0, 714, 1280, 6);
  const wash = (color: string): void => {
    g.fillStyle = color;
    g.fillRect(0, 0, 1280, 720);
  };
  if (back.flash > 0) wash(css(sun, back.flash * 0.75));
  if (back.negative > 0) wash(css(black, back.negative * 0.9));
  if (back.dim > 0) wash(css(black, back.dim * 0.55));
};
