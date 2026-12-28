// Posé sur le quai, sous les silhouettes : traces, ombres tramées, arcs des boucliers.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { VIEW } from '../projection.ts';
import type { World } from '../world/world.ts';
import { star } from './marks.ts';
import type { Figure } from './posture.ts';

const squash = VIEW.squash;

export const drawDecals = (p: Painter, world: World): void => {
  for (const b of world.bursts) {
    const fade = Math.min(1, (b.life - b.age) / (b.life * 0.4));
    if (b.kind === 'blot') {
      p.arc(b.x, b.y, 0, b.size * 0.95, TONE.black, 0.34 * fade, { squash: squash * 0.82, dots: true });
      star(p, b.x, b.y, 7, b.size * 1.1, b.size * 0.45, b.angle, TONE.black, 0.3 * fade, squash);
    } else if (b.kind === 'scorch') {
      star(p, b.x, b.y, 9, b.size, b.size * 0.34, b.angle, TONE.black, 0.55 * fade, squash);
      p.arc(b.x, b.y, b.size * 0.18, b.size * 0.3, TONE.sun, 0.5 * fade, { squash });
    } else if (b.kind === 'shock') {
      const k = b.age / b.life;
      const r = b.size * (1 - (1 - k) * (1 - k));
      p.arc(b.x, b.y, Math.max(0, r - 14 * (1 - k)), r, TONE.ivory, (1 - k) * 0.85, { squash });
    }
  }
};

export const drawShadows = (p: Painter, f: Frame, figures: readonly Figure[], almaX: number, almaY: number): void => {
  for (const fig of figures) {
    const r = fig.e.radius * (fig.e.hp > 0 ? 1.05 : 0.9);
    p.arc(fig.x + 8, fig.y + 3, 0, r, TONE.black, 0.55 * fig.alpha, { squash: squash * 0.7, dots: true });
    p.arc(fig.x, fig.y, 0, r * 0.62, TONE.black, 0.3 * fig.alpha, { squash: squash * 0.62 });
  }
  p.arc(almaX + 7, almaY + 3, 0, 13, TONE.black, 0.55, { squash: squash * 0.7, dots: true });
  // Le cercle d'Alma est aussi sa taille réelle : si le danger le touche, elle est touchée.
  const r = f.tuning.alma.radius;
  p.arc(almaX, almaY, r, r + 2.2, TONE.ivory, 0.9, { squash });
};

/** Le bouclier couvre 120° devant son porteur : on le trace au sol, là où les fils se jugent. */
export const drawGuards = (p: Painter, f: Frame, figures: readonly Figure[]): void => {
  const half = f.tuning.shield.frontHalf;
  for (const { e, x, y, alpha } of figures) {
    if (!e.shielded || e.open > 0 || e.hp <= 0) continue;
    const r = e.radius + (e.kind === 'prelate' ? 9 : 6);
    if (!f.preview) {
      p.arc(x, y, r, r + 3.5, TONE.black, 0.5 * alpha, { mid: e.facing, half, squash });
      continue;
    }
    p.arc(x, y, r, r + 7, TONE.black, alpha, { mid: e.facing, half, squash });
    p.arc(x, y, r + 2.5, r + 4, TONE.ivory, 0.6 * alpha, { mid: e.facing, half: half - 0.08, squash });
    for (const side of [-half, half]) {
      const [cx, cy] = [Math.cos(e.facing + side), Math.sin(e.facing + side) * squash];
      p.capsule(x + cx * (r - 5), y + cy * (r - 5), x + cx * (r + 11), y + cy * (r + 11), 1.6, TONE.black, alpha);
    }
  }
};
