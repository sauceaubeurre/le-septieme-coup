// L'escorte qui protège le Prélat : une chaîne du boss à chaque blindé. Elle tombe avec lui.
import type { Enemy } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import type { FoeMemory } from './types.ts';
import type { World } from './world.ts';

/** Les deux attaches, en px de vue : la cuirasse du Prélat et la poitrine du blindé. */
export interface Tether { ax: number; ay: number; bx: number; by: number }

/** Point à la fraction `u` de la chaîne, qui pend au milieu sauf quand un coup la tend. */
export const along = (t: Tether, u: number, taut: number): [number, number] => {
  const sag = Math.min(30, 6 + Math.hypot(t.bx - t.ax, t.by - t.ay) * 0.16) * (1 - taut);
  return [t.ax + (t.bx - t.ax) * u, t.ay + (t.by - t.ay) * u + sag * 4 * u * (1 - u)];
};

/** La chaîne rompue : des maillons tombent tout du long. */
const snap = (world: World, t: Tether): void => {
  for (let i = 0; i <= 8; i++) {
    const [x, y] = along(t, i / 8, 0);
    world.particles.spray({ kind: 'splinter', x, y: y + 34, z: 34, count: 2, speed: 70, lift: 90, life: 0.7, size: 4, color: TONE.black });
  }
  world.particles.spray({ kind: 'spark', x: t.bx, y: t.by + 34, z: 34, count: 8, speed: 170, lift: 60, life: 0.3, size: 2.4, color: TONE.ivory });
};

/** Un pénitent qui revêt l'armure disparaît du journal à l'endroit du nouveau blindé : ce n'est pas une mort. */
export const donned = (f: Frame, m: FoeMemory): boolean => m.kind === 'penitent'
  && f.state.enemies.some((e) => e.guard > 0 && Math.hypot(e.x - m.x, e.y - m.y) < 14);

const feet = (world: World, e: Enemy): [number, number] | null => {
  const m = world.foes.get(e.id);
  return m ? toView(m.x, m.y) : null;
};

export const trackEscort = (world: World, f: Frame): void => {
  const boss = f.state.enemies.find((e) => e.kind === 'prelate' && e.hp > 0);
  const kept = new Set<number>();
  const at = boss && boss.share < 1 ? feet(world, boss) : null;
  if (boss && at) {
    for (const g of f.state.enemies) {
      const here = g.guard === boss.id && g.hp > 0 ? feet(world, g) : null;
      if (!here) continue;
      // L'armure arrive : quatre plaques se referment sur lui.
      if (!world.tethers.has(g.id)) world.bursts.push({ kind: 'don', x: here[0], y: here[1], from: g.id, angle: 0, age: 0, life: 0.42, size: 1 });
      // La chaîne va d'un flanc à l'autre : elle ne barre ni la cuirasse ni les lanternes.
      const [ax, ay, bx, by] = [at[0], at[1] - 50, here[0], here[1] - 28];
      const d = Math.hypot(bx - ax, by - ay) || 1;
      const [ux, uy] = [(bx - ax) / d, (by - ay) / d];
      const [off, end] = [Math.min(34, d * 0.45), Math.min(12, d * 0.2)];
      world.tethers.set(g.id, { ax: ax + ux * off, ay: ay + uy * off, bx: bx - ux * end, by: by - uy * end });
      kept.add(g.id);
    }
  }
  const before = world.tethers.size;
  for (const [id, t] of world.tethers) {
    if (kept.has(id)) continue;
    snap(world, t);
    world.tethers.delete(id);
  }
  // La dernière chaîne tombée : le Prélat n'est plus gardé.
  if (before > 0 && world.tethers.size === 0 && boss) {
    const here = feet(world, boss);
    if (here) world.bursts.push({ kind: 'shock', x: here[0], y: here[1], angle: 0, age: 0, life: 0.45, size: 130 });
  }
};
