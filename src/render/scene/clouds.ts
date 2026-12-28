// Les nuages jetés sur le plomb (GDD § 4) : la marque où il tombe, l'encensoir de fumée qui vole, puis la
// fumée. De la famille de l'encens, en plus légère. Rien ne blesse ici : jamais de vert-de-gris.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import type { World } from '../world/world.ts';
import { HEM, scallops, SMOKE } from './incense.ts';
import { rim } from './marks.ts';

const squash = VIEW.squash;

/** Pendant l'annonce : un cercle en pointillé qui se précise. */
const mark = (p: Painter, x: number, y: number, r: number, k: number, time: number, thick: number): void => {
  const w = rim(thick);
  p.arc(x, y, 0, r * k, SMOKE, 0.16, { squash, dots: true });
  for (let i = 0; i < 20; i++) {
    const o = { mid: (i / 20) * Math.PI * 2 + time * 0.6, half: 0.11, squash };
    p.arc(x, y, r - 1.5 - 3.2 * w, r - 1.5 + 3.2 * w, TONE.black, 0.35 + 0.2 * k, o);
    p.arc(x, y, r - 1.5 - 2 * w, r - 1.5 + 2 * w, HEM, 0.8 + 0.18 * k, o);
  }
};

/** Il fume : un bord festonné, clair, et presque rien au milieu pour que plomb et fils restent nets. */
const fumes = (p: Painter, x: number, y: number, r: number, age: number, life: number, time: number, thick: number): void => {
  const pop = Math.min(1, age / 14);
  const size = r * (0.72 + 0.28 * (1 - (1 - pop) ** 3));
  const fade = Math.min(1, (life - age) / 40);
  p.arc(x, y, 0, size - 16, SMOKE, 0.2 * fade, { squash, dots: true });
  scallops(p, x, y, size, 13, -time * 0.18, fade, thick);
  // Trois volutes qui tournent au cœur.
  for (let i = 0; i < 3; i++) {
    const a = time * 0.7 + (i * Math.PI * 2) / 3;
    const [bx, by] = [x + Math.cos(a) * size * 0.36, y + Math.sin(a) * size * 0.36 * squash];
    p.arc(bx, by, 8, 10.5, SMOKE, 0.26 * fade, { mid: a + 1.4, half: 1.9, squash });
  }
};

export const drawClouds = (p: Painter, f: Frame, world: World, thick: number): void => {
  const r = f.tuning.thurifer.chill;
  const time = world.calm() ? 0 : world.time;
  for (const c of f.state.clouds) {
    const [x, y] = toView(c.x, c.y);
    const t = Math.max(0, c.time - 1 + f.alpha);
    if (t < c.delay) mark(p, x, y, r, t / c.delay, time, thick);
    else fumes(p, x, y, r, t - c.delay, c.life, time, thick);
  }
};

/** L'encensoir de fumée en vol, en cloche, du Thuriféraire au plomb. */
export const drawTosses = (p: Painter, world: World): void => {
  for (const b of world.bursts) {
    if (b.kind !== 'toss') continue;
    const k = Math.min(1, b.age / b.life);
    const at = (u: number): [number, number] =>
      [(b.ox ?? b.x) + (b.x - (b.ox ?? b.x)) * u, (b.oy ?? b.y) + (b.y - (b.oy ?? b.y)) * u - Math.sin(Math.PI * u) * 84];
    for (let i = 3; i >= 1; i--) {
      const [tx, ty] = at(Math.max(0, k - i * 0.07));
      p.arc(tx, ty, 0, 8.5 - i * 1.6, SMOKE, 0.62 - i * 0.14);
    }
    const [x, y] = at(k);
    p.arc(x, y, 0, 8.5, TONE.black);
    p.arc(x, y, 0, 6, SMOKE);
    p.capsule(x - 3, y - 7, x, y - 11, 1.2, TONE.black);
    p.capsule(x + 3, y - 7, x, y - 11, 1.2, TONE.black);
    p.arc(x, y, 0, 2, TONE.black);
  }
};
