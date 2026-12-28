// La pelle : le croissant du coup (l'arc et la portée de la fiche), la pelle en main, puis la jauge qui dit
// quand elle revient, sous les bottes d'Alma et à côté du barillet.
import type { Card } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { VIEW } from '../projection.ts';
import { almaStance, screenAngle } from '../world/pose.ts';
import type { World } from '../world/world.ts';

const card = (f: Frame): Card | undefined => f.tuning.cards.find((c) => c.effect.kind === 'swing');

/** Part rechargée : 1 quand la pelle est prête. */
export const shovelFill = (f: Frame): number => {
  const c = card(f);
  return c ? 1 - (f.state.cards[c.id]?.wait ?? 0) / Math.max(1, c.limit.cooldown) : 1;
};

export const drawSwing = (p: Painter, f: Frame, world: World): void => {
  const fx = card(f)?.effect;
  const half = fx?.kind === 'swing' ? fx.arc / 2 : Math.PI / 3;
  const s = almaStance(f, world.time);
  const squash = VIEW.squash;
  for (const b of world.bursts) {
    if (b.kind !== 'swing') continue;
    // Le croissant est déjà large à la première image, et balaie le reste en 60 ms.
    const sweep = Math.min(1, 0.45 + b.age / 0.06);
    const fade = b.age < 0.09 ? 1 : Math.max(0, 1 - (b.age - 0.09) / 0.15);
    const to = b.angle - half + 2 * half * sweep;
    const o = { mid: (b.angle - half + to) / 2, half: half * sweep, squash };
    p.arc(b.x, b.y, 34, b.size - 9, TONE.ivory, 0.2 * fade, o);
    p.arc(b.x, b.y, b.size - 11, b.size + 2.5, TONE.black, 0.9 * fade, o);
    p.arc(b.x, b.y, b.size - 8, b.size - 0.5, TONE.ivory, fade, o);
    const dir = screenAngle(to);
    p.sprite('spade', s.x + Math.cos(dir) * 7, s.y - 25 + Math.sin(dir) * 5, { rot: dir, alpha: Math.min(1, fade * 1.5) });
  }
};

/** Un anneau qui se remplit, la pelle au cœur : pleine et ivoire quand elle est prête. */
export const shovelIcon = (p: Painter, x: number, y: number, k: number, fill: number, alpha: number): void => {
  const at = (...xy: number[]): number[] => xy.map((v, i) => (i % 2 === 0 ? x + v * k : y + v * k));
  p.arc(x, y, 0, 17 * k, TONE.black, alpha);
  p.arc(x, y, 12.8 * k, 16 * k, TONE.ivory, 0.2 * alpha);
  if (fill >= 1) p.arc(x, y, 12.8 * k, 16 * k, TONE.ivory, alpha);
  else if (fill > 0.02) p.arc(x, y, 12.8 * k, 16 * k, TONE.ivory, alpha, { mid: -Math.PI / 2 + Math.PI * fill, half: Math.PI * fill });
  const bright = alpha * (fill >= 1 ? 1 : 0.42);
  p.capsule(x - 2 * k, y + 2 * k, x + 6 * k, y - 6 * k, 1.5 * k, TONE.ivory, bright);
  p.capsule(x + 3.8 * k, y - 8.6 * k, x + 8.6 * k, y - 3.8 * k, 1.4 * k, TONE.ivory, bright);
  p.poly(at(-1.5, -2.5, 2.5, 1.5, -2.5, 8.5, -8.5, 8, -8, 2), TONE.ivory, bright);
};

/** Deux butées de part et d'autre de la jauge : la pelle n'est pas encore là. */
export const dryMarks = (p: Painter, world: World, x: number, y: number, k: number, alpha: number): void => {
  const b = world.bursts.find((q) => q.kind === 'dry');
  if (!b) return;
  const t = b.age / b.life;
  for (const side of [-1, 1]) {
    for (const tip of [-0.5, 0.5]) {
      const [c, s] = [Math.cos(tip) * side, Math.sin(tip)];
      const near = (20 + 3 * t) * k;
      const far = near + (8 - 5 * t) * k;
      p.capsule(x + c * near, y + s * near, x + c * far, y + s * far, 2.6 * k, TONE.black, alpha * (1 - t * t));
      p.capsule(x + c * near, y + s * near, x + c * far, y + s * far, 1.3 * k, TONE.ivory, alpha * (1 - t * t));
    }
  }
};

/** Sous ses bottes : la jauge n'est là que le temps de la recharge, plus un éclat quand elle revient. */
export const drawShovelHint = (p: Painter, f: Frame, world: World, x: number, y: number): void => {
  const fill = shovelFill(f);
  const ready = world.bursts.find((b) => b.kind === 'ready');
  if (fill >= 1 && !ready) return;
  const px = x + 27 + world.jolt.x;
  const py = y + 15;
  shovelIcon(p, px, py, ready ? 0.72 + 0.16 * (1 - ready.age / ready.life) : 0.64, fill, 1);
  dryMarks(p, world, px, py, 0.64, 1);
  if (!ready) return;
  const r = 12 + (ready.age / ready.life) * 12;
  p.arc(px, py, r - 2, r, TONE.ivory, 1 - ready.age / ready.life);
};
