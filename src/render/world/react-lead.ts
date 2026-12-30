// Le plomb : tir, clic à vide, plantage, départ et retour.
import type { GameEvent } from '../../core/index.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { screenAngle } from './pose.ts';
import type { World } from './world.ts';

export const reactLead = (world: World, e: GameEvent): void => {
  const sparks = world.particles.spray;
  switch (e.type) {
    case 'shot': {
      const [x, y] = toView(e.x, e.y);
      const dir = screenAngle(e.angle);
      const gx = x + Math.cos(dir) * 30;
      const gy = y - 31 + Math.sin(dir) * 30;
      world.bursts.push({ kind: 'muzzle', x: gx, y: gy, angle: dir, age: 0, life: 0.05, size: 1 });
      world.camera.recoil(-Math.cos(dir) * 3, -Math.sin(dir) * 3);
      world.barrel.x += 1;
      sparks({ kind: 'smoke', x: gx, y: gy + 31, z: 31, count: 3, speed: 46, angle: dir, spread: 1.1, life: 0.34, size: 4, color: TONE.dim });
      break;
    }
    case 'dryFire': {
      const [x, y] = toView(e.x, e.y);
      world.barrelShake = 0.3;
      world.bursts.push({ kind: 'ping', x, y: y - 31, angle: 0, age: 0, life: 0.18, size: 16, color: TONE.dim });
      break;
    }
    case 'plant': {
      const [x, y] = toView(e.x, e.y);
      if (e.where === 'shield') {
        // Plantée là où elle a touché : la hauteur est déjà dans le point.
        sparks({ kind: 'spark', x, y, z: 0, count: 8, speed: 210, lift: 130, life: 0.22, size: 2.4, color: TONE.ivory });
        world.bursts.push({ kind: 'clank', x, y, angle: 0, age: 0, life: 0.12, size: 10 });
        break;
      }
      if (e.missed) world.bursts.push({ kind: 'miss', x, y: y - 16, angle: 0, age: 0, life: 0.45, size: 22 });
      sparks({ kind: 'splinter', x, y, z: 2, count: 7, speed: 120, lift: 170, life: 0.45, size: 5, color: TONE.wood });
      sparks({ kind: 'dust', x, y, count: 3, speed: 34, life: 0.3, size: 7, color: TONE.dust });
      break;
    }
    case 'graze': {
      const [x, y] = toView(e.x, e.y);
      sparks({ kind: 'spark', x, y, z: 22, count: 3, speed: 110, lift: 60, life: 0.16, size: 2, color: TONE.ivory });
      const foe = world.foes.get(e.enemy);
      if (foe) Object.assign(foe, { flinch: 0.033, flash: 0.05, holdX: foe.x, holdY: foe.y });
      break;
    }
    case 'launch': {
      const [x, y] = toView(e.x, e.y);
      sparks({ kind: 'dust', x, y, count: 3, speed: 70, life: 0.24, size: 6, color: TONE.dust });
      sparks({ kind: 'splinter', x, y, z: 2, count: 3, speed: 90, lift: 130, life: 0.3, size: 4, color: TONE.wood });
      break;
    }
    case 'back': {
      const [x, y] = toView(e.x, e.y);
      world.knock.v += 7;
      sparks({ kind: 'spark', x, y, z: 31, count: 3, speed: 120, lift: 90, life: 0.16, size: 2, color: TONE.sun });
      break;
    }
    default:
      break;
  }
};
