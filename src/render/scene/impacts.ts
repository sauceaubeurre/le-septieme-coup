// Les réponses aux gestes nouveaux : pelle qui cogne, braise renvoyée, brûlure, froid, phase, soin, glas.
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import type { Burst } from '../world/types.ts';
import type { World } from '../world/world.ts';
import { cased, star } from './marks.ts';

/** Trois traits courts qui partent dans le sens du coup. */
const impact = (p: Painter, b: Burst, k: number): void => {
  for (let i = -1; i <= 1; i++) {
    const a = b.angle + i * 0.5;
    const near = 10 + b.size * k;
    const far = near + b.size * (1 - k);
    cased(p, b.x + Math.cos(a) * near, b.y + Math.sin(a) * near, b.x + Math.cos(a) * far, b.y + Math.sin(a) * far,
      3 * (1 - k) + 1.4, TONE.ivory, 1 - k * k, 1.6);
  }
};

/** Une langue de feu, pointe en haut. */
const flame = (p: Painter, x: number, y: number, r: number, color: RGB): void => {
  const out = [x, y - r * 2.6];
  for (let i = 0; i <= 6; i++) out.push(x + Math.cos((i * Math.PI) / 6) * r, y + Math.sin((i * Math.PI) / 6) * r);
  p.poly(out, color);
};

/** La brûlure : six langues autour du corps, qui montent et s'éteignent. Le milieu reste lisible. */
const burn = (p: Painter, b: Burst, k: number): void => {
  for (let i = 0; i < 6; i++) {
    const a = b.angle + (i * Math.PI) / 3;
    const x = b.x + Math.cos(a) * (b.size * 0.78 + 7 * k);
    const y = b.y + Math.sin(a) * b.size * 0.8 - 18 * k;
    const r = (i % 2 ? 4.2 : 5.8) * (1 - k * k);
    flame(p, x, y, r + 2, TONE.black);
    flame(p, x, y, r, TONE.sun);
    p.arc(x, y, 0, r * 0.42, TONE.ivory);
  }
};

/** La guérison : un clou qui monte au-dessus d'Alma, et un cercle d'ivoire à ses pieds. */
const healed = (p: Painter, at: { x: number; ground: number }, k: number): void => {
  const fade = k < 0.6 ? 1 : (1 - k) / 0.4;
  const b = { x: at.x, y: at.ground };
  const y = b.y - 86 - 34 * (1 - (1 - k) * (1 - k));
  p.arc(b.x, y, 0, 11, TONE.black, fade);
  p.arc(b.x, y, 0, 9, TONE.ivory, fade);
  for (const turn of [0.6, 0.6 + Math.PI / 2]) {
    const [dx, dy] = [Math.cos(turn + k * 6) * 5.5, Math.sin(turn + k * 6) * 5.5];
    p.capsule(b.x - dx, y - dy, b.x + dx, y + dy, 1.4, TONE.black, fade);
  }
  p.capsule(b.x, y + 10, b.x, y + 22, 1.8, TONE.ivory, fade);
  p.arc(b.x, b.y, 12 + 30 * k, 15 + 30 * k, TONE.ivory, fade, { squash: VIEW.squash });
};

/** L'armure d'escorte : quatre plaques se referment sur le corps, puis un cercle d'ivoire claque. */
const don = (p: Painter, world: World, b: Burst, k: number): void => {
  const m = b.from === undefined ? undefined : world.foes.get(b.from);
  const [x, feet] = m ? toView(m.x, m.y) : [b.x, b.y];
  const y = feet - 28;
  const gap = 6 + 34 * (1 - Math.min(1, k / 0.6)) ** 2;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    if (k > 0.75) break;
    const [px, py] = [x + sx * gap, y + sy * gap * 0.8];
    p.capsule(px - 4, py + sy * 2, px + 4, py - sy * 2, 6, TONE.black);
    p.capsule(px - 3, py + sy * 1.5, px + 3, py - sy * 1.5, 3.4, TONE.lead);
    p.arc(px, py, 0, 1.6, TONE.ivory);
  }
  if (k > 0.55) p.arc(x, y, 8 + 60 * (k - 0.55), 11 + 60 * (k - 0.55), TONE.ivory, (1 - k) / 0.45);
};

/** `alma` : le soin la suit, même si elle est déjà repartie. */
export const drawImpacts = (p: Painter, world: World, alma: { x: number; ground: number }): void => {
  for (const b of world.bursts) {
    const k = b.age / b.life;
    if (b.kind === 'impact') impact(p, b, k);
    else if (b.kind === 'don') don(p, world, b, k);
    else if (b.kind === 'healed') healed(p, alma, k);
    else if (b.kind === 'reflect') {
      const r = b.size * (0.6 + 0.6 * k);
      star(p, b.x, b.y, 4, r * 1.25, r * 0.3, 0, TONE.black, 1 - k);
      star(p, b.x, b.y, 4, r, r * 0.2, 0, TONE.ivory, 1 - k);
      p.arc(b.x, b.y, r - 3, r, TONE.ivory, 1 - k);
    } else if (b.kind === 'burn') burn(p, b, k);
    else if (b.kind === 'chill') {
      // L'anneau se referme sur la balle : la chaleur s'en va.
      const r = b.size * (1 - k) + 9;
      const cold = mix(TONE.ivory, TONE.ground, 0.22);
      p.arc(b.x, b.y, r - 1, r + 2.6, TONE.black, 0.55);
      p.arc(b.x, b.y, r, r + 1.6, cold, 0.8);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + 0.4;
        p.capsule(b.x + Math.cos(a) * (r + 3), b.y + Math.sin(a) * (r + 3), b.x + Math.cos(a) * (r + 8),
          b.y + Math.sin(a) * (r + 8), 1.1, cold, 1 - k);
      }
    } else if (b.kind === 'toll' || b.kind === 'stage') {
      const count = b.kind === 'stage' ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const t = Math.max(0, k - i * 0.14) / (1 - i * 0.14);
        if (t <= 0) continue;
        const r = 18 + (b.size - 18) * (1 - (1 - t) * (1 - t));
        const alpha = (1 - t) * (b.kind === 'stage' ? 1 : 0.9);
        p.arc(b.x, b.y, r - 2, r + 4.5, TONE.black, alpha * 0.7);
        p.arc(b.x, b.y, r, r + 2.5, b.kind === 'stage' ? TONE.sun : TONE.ivory, alpha);
      }
    }
  }
};
