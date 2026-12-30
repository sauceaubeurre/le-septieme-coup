// Alma : ruée, coup reçu, clou dans le cercueil, sifflet des cent secondes, fin.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { spring } from '../fx/springs.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import type { World } from './world.ts';

export const reactAlma = (world: World, e: GameEvent, f: Frame): void => {
  const sparks = world.particles.spray;
  switch (e.type) {
    case 'dash': {
      const [x, y] = toView(e.x, e.y);
      Object.assign(world.dashFrom, { x, y });
      sparks({ kind: 'dust', x, y, count: 7, speed: 120, angle: Math.atan2(-e.dy, -e.dx), spread: 1.2, life: 0.34, size: 8, color: TONE.dust });
      break;
    }
    case 'hurt': {
      const [x, y] = toView(e.x, e.y);
      if (world.flashes.take(world.time)) {
        world.negative = 0.08;
        world.guardFlash = 0.1;
      }
      world.vignette = 1;
      world.camera.shake(0.75);
      sparks({ kind: 'shard', x, y, z: 26, count: 14, speed: 210, lift: 170, life: 0.5, size: 5, color: TONE.black });
      sparks({ kind: 'spark', x, y, z: 26, count: 8, speed: 240, lift: 60, life: 0.2, size: 2.6, color: TONE.ivory });
      const planted = f.tuning.alma.hp - e.hp;
      const nail = spring(1);
      nail.target = 0;
      world.nails[Math.max(0, planted - 1)] = nail;
      break;
    }
    case 'whistle': {
      world.hurry = 1;
      world.camera.shake(0.35);
      sparks({ kind: 'steam', x: 222, y: 178, z: 80, count: 26, speed: 120, angle: Math.PI, spread: 1.4, lift: 60, life: 1.5, size: 13, color: TONE.ivory });
      break;
    }
    case 'lost': {
      // Le train parti sans elle : Alma reste debout, rien ne tombe.
      if (f.state.alma.hp > 0) break;
      const [x, y] = toView(f.state.alma.x, f.state.alma.y);
      world.camera.shake(0.8);
      sparks({ kind: 'dust', x, y, count: 20, speed: 120, life: 0.9, size: 12, color: TONE.black });
      break;
    }
    case 'won': {
      world.camera.shake(0.5);
      break;
    }
    default:
      break;
  }
};
