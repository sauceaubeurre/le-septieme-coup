// Les fumées qui durent : l'encens, les nuages jetés, la fournaise du Prélat à nu (la loco : train.ts).
import type { Frame } from '../contracts.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { SMOKE } from './react-foes.ts';
import type { World } from './world.ts';

export const smoke = (world: World, f: Frame, steps: number): void => {
  if (steps === 0) return;
  // Un nuage tombé fume un peu, depuis son cœur.
  for (const c of f.state.clouds) {
    if (c.time < c.delay || world.random() > steps * 0.012) continue;
    const [x, y] = toView(c.x, c.y);
    world.particles.spray({ kind: 'dust', x: x + (world.random() - 0.5) * 90, y: y + (world.random() - 0.5) * 50, z: 8, count: 1,
      speed: 14, lift: 44, life: 0.8, size: 6, color: SMOKE });
  }
  for (const e of f.state.enemies) {
    if (e.hp <= 0) continue;
    const [x, y] = toView(e.x, e.y);
    // L'encens monte du sol, sous les silhouettes : il ne passe jamais devant un fil.
    if (e.kind === 'thurifer' && world.random() < steps * 0.025) {
      world.particles.spray({ kind: 'dust', x: x + (world.random() - 0.5) * 34, y, z: 14, count: 1, speed: 20, lift: 56,
        life: 0.9, size: 6, color: SMOKE });
    }
    if (e.kind === 'prelate' && e.stage >= 3 && world.random() < steps * 0.09) {
      world.particles.spray({ kind: 'spark', x: x + (world.random() - 0.5) * 40, y, z: 56 + world.random() * 30, count: 1,
        speed: 44, lift: 170, life: 0.5, size: 2.2, color: TONE.sun });
    }
  }
};
