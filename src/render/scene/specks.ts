// Dessine les éclats. La poussière et la vapeur du train passent dessous, le reste au-dessus des fils.
import type { Particle, Particles } from '../fx/particles.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';

const draw = (p: Painter, s: Particle): void => {
  const k = s.age / s.life;
  const x = s.x;
  const y = s.y - s.z;
  if (s.kind === 'dust') p.arc(x, y, 0, s.size * (0.5 + k * 1.2), s.color, 0.5 * (1 - k), { squash: 0.66 });
  else if (s.kind === 'smoke' || s.kind === 'steam') p.arc(x, y, 0, s.size * (0.6 + k * 1.5), s.color, 0.32 * (1 - k));
  else if (s.kind === 'spark') {
    const long = 0.026 * (1 - k * 0.6);
    const tx = x - s.vx * long;
    const ty = y - (s.vy - s.vz) * long;
    p.capsule(x, y, tx, ty, s.size * (1 - k * 0.5) + 1.1, TONE.black, 0.55 * (1 - k));
    p.capsule(x, y, tx, ty, s.size * (1 - k * 0.5), s.color, 1 - k * k);
  } else if (s.kind === 'splinter') {
    const dx = Math.cos(s.rot) * s.size;
    const dy = Math.sin(s.rot) * s.size;
    p.capsule(x - dx, y - dy, x + dx, y + dy, 1.7, s.color, 1 - k * k);
  } else {
    const points: number[] = [];
    for (let i = 0; i < 3; i++) {
      const a = s.rot + i * 2.2;
      points.push(x + Math.cos(a) * s.size, y + Math.sin(a) * s.size);
    }
    p.poly(points, s.color, 1 - k * k);
  }
};

export const drawSpecks = (p: Painter, particles: Particles, under: boolean): void => {
  for (const s of particles.list) if ((s.kind === 'dust' || s.kind === 'steam') === under) draw(p, s);
};
