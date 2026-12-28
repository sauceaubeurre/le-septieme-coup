// La main gauche et les clous : la pelle et ce qu'elle touche, le frôlement, le clou ébranlé ou arraché.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { screenAngle } from './pose.ts';
import type { World } from './world.ts';

/** La portée de la pelle vient de la fiche portée, pas d'un nombre recopié ici. */
const reach = (f: Frame): number => {
  for (const c of f.tuning.cards) if (c.effect.kind === 'swing') return c.effect.range;
  return 85;
};

const hit = (world: World, enemy: number, stop: number, flash: number): void => {
  const foe = world.foes.get(enemy);
  if (foe) Object.assign(foe, { flinch: stop, flash, holdX: foe.x, holdY: foe.y });
};

export const reactGesture = (world: World, e: GameEvent, f: Frame): void => {
  const sparks = world.particles.spray;
  switch (e.type) {
    case 'swing': {
      const [x, y] = toView(e.x, e.y);
      const dir = screenAngle(e.angle);
      world.bursts.push({ kind: 'swing', x, y, angle: e.angle, age: 0, life: 0.24, size: reach(f) });
      world.knock.v += 5;
      sparks({ kind: 'dust', x: x + Math.cos(dir) * 58, y: y + Math.sin(dir) * 46, count: 7, speed: 130, angle: dir, spread: 2.2, life: 0.32, size: 7, color: TONE.dust });
      break;
    }
    case 'gestureDry':
      // Pas une alerte : la jauge bute et tressaute, sans secousse d'écran ni éclair.
      world.jolt.v = 170;
      world.bursts.push({ kind: 'dry', x: 0, y: 0, angle: 0, age: 0, life: 0.18, size: 1 });
      break;
    case 'shove': {
      const [x, y] = toView(e.x, e.y);
      const [ax, ay] = toView(f.state.alma.x, f.state.alma.y);
      const dir = Math.atan2(y - ay, x - ax);
      // Trois pas d'arrêt sur l'image : un coup lourd se sent.
      hit(world, e.enemy, 0.05, 0.07);
      world.bursts.push({ kind: 'impact', x, y: y - 24, angle: dir, age: 0, life: 0.14, size: 22 });
      sparks({ kind: 'spark', x, y, z: 24, count: 8, speed: 260, angle: dir, spread: 1.2, lift: 80, life: 0.22, size: 2.6, color: TONE.ivory });
      sparks({ kind: 'dust', x, y, count: 5, speed: 130, angle: dir, spread: 1.2, life: 0.32, size: 8, color: TONE.dust });
      world.camera.shake(0.12);
      break;
    }
    case 'reflect': {
      const [x, y] = toView(e.x, e.y);
      world.bursts.push({ kind: 'reflect', x, y, angle: 0, age: 0, life: 0.18, size: 26 });
      sparks({ kind: 'spark', x, y, z: 8, count: 7, speed: 230, lift: 70, life: 0.2, size: 2.4, color: TONE.ivory });
      world.camera.shake(0.14);
      break;
    }
    case 'burn': {
      const [x, y] = toView(e.x, e.y);
      hit(world, e.enemy, 0.05, 0.09);
      world.bursts.push({ kind: 'burn', x, y: y - 22, angle: world.random() * 3, age: 0, life: 0.3, size: 26 });
      sparks({ kind: 'spark', x, y, z: 24, count: 10, speed: 260, lift: 110, life: 0.3, size: 3, color: TONE.sun });
      sparks({ kind: 'smoke', x, y, z: 26, count: 4, speed: 34, lift: 60, life: 0.7, size: 9, color: TONE.black });
      world.camera.shake(0.2);
      break;
    }
    case 'nearMiss':
      world.bursts.push({ kind: 'graze', x: world.dashFrom.x, y: world.dashFrom.y, angle: 0, age: 0, life: 0.34, size: 1 });
      break;
    case 'loosen':
      world.loose.v += 34;
      break;
    case 'heal': {
      const [x, y] = toView(e.x, e.y);
      // `x` porte ici le rang du clou sorti du cercueil.
      world.bursts.push({ kind: 'pulled', x: f.tuning.alma.hp - e.hp, y: 0, angle: 0, age: 0, life: 0.7, size: 1 });
      world.bursts.push({ kind: 'healed', x, y, angle: 0, age: 0, life: 0.7, size: 1 });
      break;
    }
    default:
      break;
  }
};
