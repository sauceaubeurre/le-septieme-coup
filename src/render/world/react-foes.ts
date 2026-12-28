// Les nouveautés de la foule : la cloche, les morts relevés, l'encens, et les phases du Prélat.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { mix, TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import type { World } from './world.ts';

const EARTH = mix(TONE.wood, TONE.black, 0.35);
export const SMOKE = mix(TONE.ivory, TONE.ground, 0.4);

export const reactFoes = (world: World, e: GameEvent, f: Frame): void => {
  const sparks = world.particles.spray;
  if (!('x' in e)) return;
  const [x, y] = toView(e.x, e.y);
  switch (e.type) {
    case 'telegraph':
      // La cloche n'est pas un danger : une lueur d'ivoire à sa hauteur, jamais de vert-de-gris.
      if (e.attack === 'toll') world.bursts.push({ kind: 'ping', x, y: y - 66, angle: 0, age: 0, life: 0.3, size: 34, color: TONE.ivory });
      break;
    case 'cloud': {
      // L'encensoir jette sa fumée : elle vole jusqu'au plomb (scene/clouds.ts la suit depuis là).
      const m = world.foes.get(e.enemy);
      const [ox, oy] = m ? toView(m.x, m.y) : [x, y];
      world.bursts.push({ kind: 'toss', x, y, ox, oy: oy - 44, angle: 0, age: 0, life: e.steps / 60, size: 1 });
      break;
    }
    case 'strike':
      if (e.attack === 'burst') {
        // La corolle crache : une onde courte, des étincelles, et les braises partent.
        world.camera.shake(0.35);
        world.bursts.push({ kind: 'shock', x, y, angle: 0, age: 0, life: 0.3, size: 130 });
        sparks({ kind: 'spark', x, y, z: 62, count: 18, speed: 300, lift: 60, life: 0.35, size: 3, color: TONE.sun });
      } else if (e.attack === 'toll') {
        world.bursts.push({ kind: 'toll', x, y: y - 62, angle: 0, age: 0, life: 0.45, size: 96 });
        world.camera.shake(0.18);
      } else if (e.attack === 'ember') {
        // La fumée part avec la braise, du côté d'Alma.
        sparks({ kind: 'smoke', x, y, z: 46, count: 5, speed: 60, angle: f.state.alma.x > e.x ? 0 : Math.PI, spread: 1.4, lift: 30,
          life: 0.5, size: 8, color: SMOKE });
      }
      break;
    case 'spawn':
      if (!e.raised) break;
      // La terre saute : ces pénitents-là sortent du sol.
      sparks({ kind: 'splinter', x, y, z: 4, count: 12, speed: 140, lift: 210, life: 0.6, size: 6, color: EARTH });
      sparks({ kind: 'dust', x, y, count: 7, speed: 90, life: 0.5, size: 11, color: TONE.dust });
      break;
    case 'chill':
      world.bursts.push({ kind: 'chill', x, y, angle: 0, age: 0, life: 0.34, size: 26 });
      sparks({ kind: 'dust', x, y, count: 6, speed: 46, lift: 34, life: 0.6, size: 7, color: SMOKE });
      break;
    case 'phase': {
      const last = e.stage >= 3;
      // Un moment rare : deux ondes, l'armure qui vole, et le seul éclair de la phase.
      if (world.flashes.take(world.time)) world.flashSun = 0.08;
      world.camera.shake(last ? 1 : 0.8);
      world.shift = 4;
      world.bursts.push({ kind: 'shock', x, y, angle: 0, age: 0, life: 0.6, size: last ? 360 : 260 });
      world.bursts.push({ kind: 'stage', x, y: y - 74, angle: 0, age: 0, life: 0.55, size: last ? 190 : 140 });
      sparks({ kind: 'shard', x, y, z: 72, count: last ? 36 : 22, speed: 300, lift: 240, life: 0.8, size: 8, color: TONE.black });
      sparks({ kind: 'spark', x, y, z: 72, count: last ? 24 : 14, speed: 340, lift: 100, life: 0.4, size: 3.2, color: TONE.sun });
      break;
    }
    default:
      break;
  }
};
