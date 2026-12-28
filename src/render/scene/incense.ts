// Ce que le sol retient : la zone d'encens (nuage festonné, jamais en vert-de-gris), les tombes que la cloche
// peut rouvrir, et la terre d'où sortent les morts.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import { rim } from './marks.ts';
import type { Figure } from './posture.ts';

const squash = VIEW.squash;
export const SMOKE = mix(TONE.ivory, TONE.ground, 0.38);
/** Le bord d'un encens, plus clair que sa fumée : c'est lui qui dit où ne pas laisser son plomb (3:1, GDD § 5). */
export const HEM = mix(TONE.ivory, TONE.ground, 0.15);

/** Des festons tournés vers le dehors : jamais la ligne nette d'un danger. */
export const scallops = (p: Painter, x: number, y: number, size: number, count: number, turn: number, fade: number,
  thick: number): void => {
  const k = rim(thick);
  for (let n = 0; n < count; n++) {
    const a = (n / count) * Math.PI * 2 + turn;
    const [bx, by] = [x + Math.cos(a) * (size - 13), y + Math.sin(a) * (size - 13) * squash];
    p.arc(bx, by, 13 - 3 * k, 13 + 3 * k, TONE.black, 0.5 * fade, { mid: a, half: 1.2, squash });
    p.arc(bx, by, 13 - 1.8 * k, 13 + 1.8 * k, HEM, 0.95 * fade, { mid: a, half: 1.2, squash });
  }
};

/** Le plomb planté dans cet encens s'éteint : on en voit le bord exact, à 90 px (GDD § 4). */
export const drawIncense = (p: Painter, f: Frame, figures: readonly Figure[], time: number, thick: number): void => {
  const r = f.tuning.thurifer.chill;
  for (const { e, x, y } of figures) {
    if (e.kind !== 'thurifer' || e.hp <= 0) continue;
    // Assez léger pour que plomb et fils restent nets quand les nuages se cumulent.
    p.arc(x, y, 0, r - 8, SMOKE, 0.035, { squash });
    p.arc(x, y, r * 0.42, r - 10, SMOKE, 0.085, { squash, dots: true });
    scallops(p, x, y, r, 17, time * 0.22 + e.id, 1, thick);
  }
};

const cross = (p: Painter, x: number, y: number, lean: number, alpha: number): void => {
  const [ux, uy] = [Math.sin(lean), -Math.cos(lean)];
  p.capsule(x, y, x + ux * 17, y + uy * 17, 2.1, TONE.black, alpha);
  p.capsule(x + ux * 12 - 5.5, y + uy * 12, x + ux * 12 + 5.5, y + uy * 12, 1.9, TONE.black, alpha);
  p.capsule(x + ux * 4, y + uy * 4, x + ux * 15, y + uy * 15, 0.6, TONE.ivory, alpha * 0.7);
};

/** Les tombes récentes : visibles tant qu'un Sonneur vit, et elles remuent quand sa cloche sonne. */
export const drawGraves = (p: Painter, f: Frame, figures: readonly Figure[], time: number): void => {
  const ringers = figures.filter((g) => g.e.kind === 'ringer' && g.e.hp > 0);
  if (ringers.length === 0) return;
  const tolling = ringers.some((g) => g.e.phase === 'tele' || g.e.phase === 'act');
  f.state.graves.forEach((g, i) => {
    const [x, y] = toView(g.x, g.y);
    const shake = tolling ? Math.sin(time * 38 + i * 2.1) * 2 : 0;
    p.arc(x, y + 1, 0, tolling ? 15 : 11, TONE.black, tolling ? 0.5 : 0.25, { squash: 0.45, dots: true });
    cross(p, x + shake, y, (i % 2 ? 0.14 : -0.12) + shake * 0.02, tolling ? 0.95 : 0.55);
  });
};

/** Sous les silhouettes relevées : une fosse qui se referme et de la terre remuée. */
export const drawRising = (p: Painter, figures: readonly Figure[]): void => {
  for (const { e, x, y, rise } of figures) {
    if (rise >= 1) continue;
    const r = e.radius * (1.55 - rise * 0.55);
    p.arc(x, y, 0, r + 4, TONE.ivory, 0.35 * (1 - rise), { squash: squash * 0.55 });
    p.arc(x, y, 0, r, TONE.black, 0.85 * (1 - rise * 0.6), { squash: squash * 0.55 });
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + e.id;
      const out = r + 3 + rise * 9;
      const px = x + Math.cos(a) * out;
      const py = y + Math.sin(a) * out * 0.42 - Math.sin(rise * Math.PI) * 9;
      p.capsule(px, py, px + Math.cos(a) * 4, py - 2, 2.4, TONE.wood, 1 - rise * 0.5);
    }
  }
};
