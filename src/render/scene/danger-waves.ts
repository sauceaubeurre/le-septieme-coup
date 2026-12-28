// L'onde de cloche (annoncée puis vivante) et les rayons autour des lanternes qui vont frapper.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import type { World } from '../world/world.ts';
import { HEAD, posture, up } from './posture.ts';
import type { Figure } from './posture.ts';

const squash = VIEW.squash;

const band = (p: Painter, x: number, y: number, r: number, half: number, k: number): void => {
  p.arc(x, y, Math.max(0, r - half), r + half, TONE.danger, 0.4, { squash });
  for (const edge of [r - half, r + half]) {
    if (edge <= 4) continue;
    p.arc(x, y, edge - 3.2 * k, edge + 3.2 * k, TONE.black, 0.9, { squash });
    p.arc(x, y, edge - 1.8 * k, edge + 1.8 * k, TONE.danger, 1, { squash });
  }
};

export const rings = (p: Painter, f: Frame, world: World, figures: readonly Figure[], k: number): void => {
  const spec = f.tuning.boss.ring;
  for (const g of f.state.rings) {
    const [x, y] = toView(g.x, g.y);
    band(p, x, y, Math.max(8, g.r - spec.speed * (1 - f.alpha)), spec.half, k);
  }
  for (const { e, x, y } of figures) {
    if (e.hp <= 0 || e.attack !== 'wave' || e.phase !== 'tele') continue;
    const progress = Math.min(1, e.time / Math.max(1, e.duration));
    // Jusqu'où l'onde ira, et un anneau qui enfle au pied de la cloche.
    for (let i = 0; i < 40; i++) {
      p.arc(x, y, spec.max - 2.5 * k, spec.max + 2.5 * k, TONE.danger, 0.55, { mid: (i / 40) * Math.PI * 2, half: 0.045, squash });
    }
    band(p, x, y, f.tuning.boss.radius + 6 + progress * 26, 5 + progress * 9, k);
    p.arc(x, y, spec.max * progress - 2, spec.max * progress + 2, TONE.danger, 0.3 + 0.3 * Math.sin(world.time * 30), { squash });
  }
};

/** Double codage : la lanterne change d'encre, et des rayons poussent autour d'elle. */
export const rays = (p: Painter, world: World, figures: readonly Figure[]): void => {
  for (const fig of figures) {
    const s = posture(fig);
    // Le balayage couronné a sa corolle enflammée : des rayons en plus ne feraient que brouiller le heaume.
    if (!s.danger || (fig.e.kind === 'prelate' && fig.e.attack === 'burst')) continue;
    const boss = fig.e.kind === 'prelate';
    const [x, y] = up(s, HEAD[fig.e.kind]);
    const size = boss ? 1.9 : 1;
    p.sprite('glow', x, y, { sx: size * (0.8 + s.progress * 0.6), sy: size * (0.8 + s.progress * 0.6), tint: TONE.danger, alpha: 0.55 });
    for (let k = 0; k < 6; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 3 + world.time * 2.4;
      const near = 15 * size;
      const far = near + (4 + 8 * s.progress) * size;
      const ax = x + Math.cos(a) * near;
      const ay = y + Math.sin(a) * near;
      const bx = x + Math.cos(a) * far;
      const by = y + Math.sin(a) * far;
      p.capsule(ax, ay, bx, by, 3, TONE.black);
      p.capsule(ax, ay, bx, by, 1.5, TONE.danger);
    }
  }
};
