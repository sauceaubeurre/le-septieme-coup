// La lanterne : verre au soleil au repos, vert-de-gris quand un coup s'annonce, éteinte à la mort.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { up } from './posture.ts';
import type { Posture } from './posture.ts';

export const lantern = (p: Painter, s: Posture, height: number, size: number, alpha: number, tint: RGB | undefined): void => {
  const [x, y] = up(s, height);
  const o = { rot: s.tilt, sx: size, sy: size, alpha };
  if (!s.away && !s.dead) p.sprite('glass', x, y, { ...o, tint: tint ?? (s.danger ? TONE.danger : TONE.sun) });
  p.sprite(s.away ? 'lanternBack' : 'lantern', x, y, { ...o, tint });
};
