// Pénitents, blindés et duellistes : robe, lanterne pour visage, et ce qu'ils tiennent.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { VIEW } from '../projection.ts';
import { screenAngle } from '../world/pose.ts';
import { HEAD, posture, up } from './posture.ts';
import type { Figure, Posture } from './posture.ts';

/** La lanterne : verre au soleil au repos, vert-de-gris quand le coup s'annonce, éteinte à la mort. */
const lantern = (p: Painter, s: Posture, height: number, size: number, alpha: number, tint: RGB | undefined): void => {
  const [x, y] = up(s, height);
  const o = { rot: s.tilt, sx: size, sy: size, alpha };
  if (!s.away && !s.dead) p.sprite('glass', x, y, { ...o, tint: tint ?? (s.tele || s.act ? TONE.danger : TONE.sun) });
  p.sprite(s.away ? 'lanternBack' : 'lantern', x, y, { ...o, tint });
};

const penitent = (p: Painter, f: Figure, s: Posture, tint: RGB | undefined): void => {
  const staff = (): void => {
    if (s.dead) return;
    const raise = (s.cx >= 0 ? -1.3 : 1.3) * (s.tele ? s.progress : 0);
    const reach = s.act ? 19 : 11;
    p.sprite('staff', s.x + s.cx * reach, s.y - 20 + s.cy * reach * VIEW.squash, { rot: screenAngle(f.e.facing) + raise, alpha: f.alpha, tint });
  };
  if (s.away) staff();
  p.sprite('robe', s.x, s.y, { rot: s.tilt, alpha: f.alpha, tint });
  lantern(p, s, HEAD.penitent, 1, f.alpha, tint);
  if (!s.away) staff();
};

const bearer = (p: Painter, f: Figure, s: Posture, tint: RGB | undefined): void => {
  const plate = (): void => {
    if (f.e.open > 0 || s.dead) {
      p.sprite('plate', s.x - 24, s.y + 3, { rot: 1.4, sy: 0.55, alpha: f.alpha, tint });
      return;
    }
    const d = f.e.radius + 4;
    p.sprite('plate', s.x + s.cx * d, s.y - 16 + s.cy * d * VIEW.squash,
      { sx: 0.6 + 0.4 * Math.abs(s.cy), sy: 0.84, rot: s.tilt * 0.5, alpha: f.alpha, tint });
  };
  if (s.cy < 0) plate();
  p.sprite('heavyRobe', s.x, s.y, { rot: s.tilt, alpha: f.alpha, tint });
  lantern(p, s, HEAD.shield, 1.08, f.alpha, tint);
  if (s.cy >= 0) plate();
};

const duelist = (p: Painter, f: Figure, s: Posture, tint: RGB | undefined): void => {
  const side = s.cx >= 0 ? 1 : -1;
  const ahead = screenAngle(f.e.facing);
  const blade = (): void => {
    if (s.dead) return;
    const angle = s.act ? ahead : s.tele ? ahead + Math.PI - side * (0.9 - s.progress * 0.5) : side > 0 ? 1.05 : Math.PI - 1.05;
    p.sprite('saber', s.x + side * 12, s.y - 21, { rot: angle, alpha: f.alpha, tint });
  };
  if (s.act && f.e.attack === 'rush') {
    for (let k = 2; k >= 1; k--) {
      p.sprite('duster', s.x - s.cx * 20 * k, s.y - s.cy * 20 * k * VIEW.squash, { rot: s.tilt + s.cx * 0.3, alpha: f.alpha * 0.34 / k });
    }
  }
  if (s.away) blade();
  p.sprite('duster', s.x, s.y, { rot: s.tilt + (s.act ? s.cx * 0.3 : 0), sy: s.tele ? 1 - s.progress * 0.1 : 1, alpha: f.alpha, tint });
  lantern(p, s, HEAD.duelist, 0.84, f.alpha, tint);
  const [hx, hy] = up(s, HEAD.duelist + 12);
  p.sprite('flatHat', hx, hy, { rot: s.tilt, alpha: f.alpha, tint });
  if (!s.away) blade();
};

export const drawMinion = (p: Painter, f: Figure): void => {
  const s = posture(f);
  const tint = f.m.flash > 0 ? TONE.ivory : undefined;
  if (f.e.kind === 'shield') bearer(p, f, s, tint);
  else if (f.e.kind === 'duelist') duelist(p, f, s, tint);
  else penitent(p, f, s, tint);
};
