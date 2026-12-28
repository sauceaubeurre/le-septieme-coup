// En haut, la vie du Prélat : ses cornes, la barre et les tiers des phases. Gardé par son escorte, elle
// passe au fer et s'enchaîne ; la part rendue par la cloche s'allume en ivoire.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import type { RGB } from '../palette.ts';
import type { World } from '../world/world.ts';

const WIDTH = 420;
const LEFT = 640 - WIDTH / 2;
const IRON = mix(TONE.black, TONE.ivory, 0.46);
const EMPTY = mix(TONE.black, TONE.ground, 0.34);

const clamp = (v: number): number => Math.max(0, Math.min(1, v));

export const drawBossBar = (p: Painter, f: Frame, world: World, thick: number): void => {
  const bar = world.bar;
  const boss = f.state.enemies.find((e) => e.kind === 'prelate');
  if (!bar.id || (!boss && bar.trail < 0.005)) return;
  const k = Math.min(1.5, thick);
  const [y, r] = [12 + 14 * k, 6 * k];
  /** Un tronçon net entre deux parts de vie. */
  const span = (from: number, to: number, color: RGB, alpha = 1): void => {
    const [a, b] = [LEFT + WIDTH * clamp(from), LEFT + WIDTH * clamp(to)];
    if (b - a > 0.4) p.poly([a, y - r, b, y - r, b, y + r, a, y + r], color, alpha);
  };
  const guarded = !!boss && boss.share < 1;
  p.capsule(LEFT, y, LEFT + WIDTH, y, r + 4.5 * k, TONE.black, 0.95);
  span(0, 1, EMPTY);
  const fill = clamp(bar.fill.x);
  span(fill, bar.trail, TONE.dim);
  span(0, fill, guarded ? IRON : TONE.copper);
  // La cloche a rendu de la vie : le morceau revenu brille, puis rejoint le reste.
  if (bar.mendAge < 1.3) span(bar.mendFrom, fill, TONE.ivory, Math.min(1, (1.3 - bar.mendAge) / 0.6));
  if (guarded) {
    for (let x = LEFT + 11; x < LEFT + WIDTH * fill - 6; x += 17) {
      p.arc(x, y, r * 0.42, r * 0.86, TONE.black, 0.9);
      p.capsule(x + r * 0.7, y, x + 17 - r * 0.7, y, 1.1 * k, TONE.black, 0.9);
    }
  }
  // Les tiers : là où commencent ses phases.
  for (const third of [1 / 3, 2 / 3]) {
    const x = LEFT + WIDTH * third;
    p.capsule(x, y - r - 3, x, y + r + 3, 1.6 * k, TONE.black);
  }
  // Son heaume en ivoire, visière allumée : la barre est la sienne.
  const head = LEFT - 26 * k;
  p.sprite('horns', head, y + 3 * k, { sx: 0.4 * k, sy: 0.44 * k, tint: TONE.ivory });
  p.sprite('helm', head, y + 3 * k, { sx: 0.52 * k, sy: 0.52 * k, tint: TONE.ivory });
  p.capsule(head - 3.6 * k, y + 3 * k, head + 3.6 * k, y + 3 * k, 2.4 * k, TONE.black);
  p.arc(head, y + 3 * k, 0, 1.7 * k, TONE.sun);
  // Gardé : un écu au bout de la barre.
  if (guarded) p.sprite('tower', LEFT + WIDTH + 22 * k, y + 1, { sx: 0.27 * k, sy: 0.25 * k });
};
