// La cloche menée au bout rend de la vie au Prélat (GDD § 9) : des anneaux de cloche filent du Sonneur à
// sa cuirasse, puis des croix montent. La forme dit le soin : on va couper la cloche.
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import type { Burst } from '../world/types.ts';
import type { World } from '../world/world.ts';

/** Les pieds d'un corps suivi, en px de vue ; à défaut, le point où l'effet est né. */
const follow = (world: World, id: number | undefined, x: number, y: number): [number, number] => {
  const m = id === undefined ? undefined : world.foes.get(id);
  return m ? toView(m.x, m.y) : [x, y];
};

const link = (p: Painter, world: World, b: Burst, size: number): void => {
  const [bx, by] = follow(world, b.to, b.x, b.y + 66);
  const [ax, ay] = follow(world, b.from, bx, by);
  const k = b.age / b.life;
  const lift = Math.min(130, 40 + Math.hypot(bx - ax, by - ay) * 0.25);
  const at = (u: number): [number, number] =>
    [ax + (bx - ax) * u, ay - 62 + (by - 66 - (ay - 62)) * u - Math.sin(Math.PI * u) * lift];
  const fade = k > 0.75 ? (1 - k) * 4 : 1;
  // La trace : des points qui relient les deux, pour lire d'où vient le soin.
  const head = Math.min(1, k * 2);
  for (let i = 0; i <= 26; i++) {
    if (i / 26 > head) break;
    const [x, y] = at(i / 26);
    p.arc(x, y, 0, 3.4 * size, TONE.black, 0.55 * fade);
    p.arc(x, y, 0, 1.8 * size, TONE.ivory, 0.85 * fade);
  }
  for (let i = 0; i < 4; i++) {
    const u = k * 2.1 - i * 0.24;
    if (u <= 0 || u >= 1) continue;
    const [x, y] = at(u);
    p.arc(x, y, 5.6 * size, 12.4 * size, TONE.black, 0.85);
    p.arc(x, y, 7.4 * size, 10.6 * size, TONE.ivory);
  }
};

const cross = (p: Painter, x: number, y: number, r: number, alpha: number): void => {
  const arms = [[r, 0], [0, r * 1.35]] as const;
  for (const [dx, dy] of arms) p.capsule(x - dx, y - dy, x + dx, y + dy, r * 0.3 + 1.8, TONE.black, alpha);
  for (const [dx, dy] of arms) p.capsule(x - dx, y - dy, x + dx, y + dy, r * 0.3, TONE.ivory, alpha);
};

/** `thick` : anneaux et croix grossissent sur les petits écrans. */
export const drawMend = (p: Painter, world: World, thick: number): void => {
  const size = Math.min(1.5, thick);
  for (const b of world.bursts) {
    if (b.kind === 'mend') link(p, world, b, size);
    else if (b.kind === 'crosses') {
      const [x, y] = follow(world, b.to, b.x, b.y + 40);
      // Les croix partent quand les anneaux arrivent.
      for (let i = 0; i < 5; i++) {
        const k = b.age / b.life - 0.3 - i * 0.07;
        if (k <= 0 || k >= 0.5) continue;
        const side = (i - 2) * 24;
        cross(p, x + side, y - 46 - 150 * k - (i % 2) * 16, 7.5 * size, Math.min(1, (0.5 - k) * 5));
      }
    }
  }
};
