// Le Sonneur : soutane étroite, potence au dos, et la cloche qui pend à côté de sa lanterne. Sa cloche n'est pas un
// danger : elle se balance et rayonne en arcs d'ivoire, la lanterne reste au soleil.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { lantern } from './lantern.ts';
import { cased } from './marks.ts';
import { HEAD } from './posture.ts';
import type { Figure, Posture } from './posture.ts';

/** Bout de la potence, et centre de la cloche sous son anse (px de vue, pièces agrandies de 1,12). */
const HANG = { x: 29, y: 87 } as const;
const DROP = 20;

/** Des arcs de son de part et d'autre : la voix de la cloche, qu'on lit sans le son. */
const peals = (p: Painter, x: number, y: number, time: number, level: number): void => {
  for (let i = 0; i < 2; i++) {
    const r = 25 + i * 11 + Math.sin(time * 15 - i * 1.8) * 3;
    const alpha = level * (i === 0 ? 1 : 0.7);
    for (const mid of [0, Math.PI]) {
      p.arc(x, y, r - 1.6, r + 3.6, TONE.black, alpha * 0.8, { mid, half: 0.55 });
      p.arc(x, y, r, r + 2.2, TONE.ivory, alpha, { mid, half: 0.55 });
    }
  }
};

export const drawRinger = (p: Painter, f: Figure, s: Posture, tint: RGB | undefined): void => {
  const side = s.cx > 0.25 ? -1 : 1;
  const sway = s.dead ? 1.5 : f.m.sway.x;
  const ringing = s.tele || s.act;
  // Il tire la corde : le corps se tasse à chaque coup de cloche.
  const pull = ringing ? 1 - 0.09 * Math.min(1, Math.abs(sway)) : 1;
  const hx = s.x + side * HANG.x;
  const hy = s.y - HANG.y * (s.dead ? 0.35 : 1);
  const at = (dx: number, dy: number): [number, number] =>
    [hx + dx * Math.cos(sway) - dy * Math.sin(sway), hy + dx * Math.sin(sway) + dy * Math.cos(sway)];
  const [bx, by] = at(0, DROP);

  const gallows = (): void => {
    p.sprite('yoke', s.x, s.y, { sx: side, rot: s.tilt, alpha: f.alpha, tint });
    p.sprite('bell', hx, hy, { rot: sway, alpha: f.alpha, tint });
    if (!ringing) return;
    const [rx, ry] = at(-side * 9, 30);
    cased(p, rx, ry, s.x + side * 7, s.y - 21, 1.6, TONE.ivory, f.alpha, 1.2);
  };

  if (!s.away) gallows();
  p.sprite('cassock', s.x, s.y, { rot: s.tilt, sy: pull, alpha: f.alpha, tint });
  lantern(p, s, HEAD.ringer * pull, 1, f.alpha, tint);
  if (s.away) gallows();
  if (ringing) peals(p, bx, by, f.time, s.act ? 1 : Math.min(1, 0.25 + s.progress));
};
