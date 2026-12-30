// Les coups portés, le Septième Coup, les morts et les entrées. Plus c'est rare, plus c'est gros.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import { screenAngle } from './pose.ts';
import type { World } from './world.ts';

const SPARKS = { front: 4, flank: 7, back: 11 } as const;

export const reactFight = (world: World, e: GameEvent, f: Frame): void => {
  const sparks = world.particles.spray;
  switch (e.type) {
    case 'hit': {
      const [x, y] = toView(e.x, e.y);
      const [ax, ay] = toView(f.state.alma.x, f.state.alma.y);
      const dir = Math.atan2(ay - y, ax - x);
      const white = e.heat === 'white';
      const foe = world.foes.get(e.enemy);
      if (foe) Object.assign(foe, { flinch: 0.033, flash: e.side === 'front' ? 0 : white ? 0.09 : 0.06, holdX: foe.x, holdY: foe.y });
      sparks({ kind: 'spark', x, y, z: 24, count: SPARKS[e.side] + (white ? 4 : 0), speed: white ? 320 : 220, angle: dir, spread: 1.7,
        lift: 90, life: 0.24, size: white ? 3.2 : 2.4, color: e.side === 'front' ? TONE.dim : white ? TONE.ivory : TONE.sun });
      // Trois réponses qu'on lit sans la couleur : croix épaisse (amorti), anneau troué (froid, sans cran),
      // losange qui monte (cran validé).
      if (e.side === 'front') world.bursts.push({ kind: 'clank', x, y: y - 26, angle: dir, age: 0, life: 0.3, size: 17 });
      else {
        world.camera.shake(white ? 0.16 : 0.09);
        const kind = e.heat === 'cold' ? 'cold' : 'notch';
        world.bursts.push({ kind, x, y: y - (kind === 'cold' ? 30 : 54), angle: 0, age: 0, life: kind === 'cold' ? 0.34 : 0.3, size: 22 });
      }
      break;
    }
    case 'splash': {
      const [x, y] = toView(e.x, e.y);
      sparks({ kind: 'spark', x, y, z: 22, count: 6, speed: 180, lift: 120, life: 0.25, size: 2.6, color: TONE.sun });
      const foe = world.foes.get(e.enemy);
      if (foe) Object.assign(foe, { flinch: 0.033, flash: 0.06, holdX: foe.x, holdY: foe.y });
      break;
    }
    case 'sixth': {
      const [x, y] = toView(e.x, e.y);
      if (world.flashes.take(world.time)) world.flashSun = 0.08;
      world.bursts.push({ kind: 'converge', x, y: y - 30, angle: 0, age: 0, life: 0.14, size: 110 });
      break;
    }
    case 'seventh': {
      const [x, y] = toView(e.x, e.y);
      const from = screenAngle(e.angle);
      const boss = world.foes.get(e.enemy)?.kind === 'prelate';
      world.shift = 4;
      world.camera.shake(boss ? 1 : 0.8);
      world.bursts.push({ kind: 'seven', x, y: y - (boss ? 68 : 26), angle: from, age: 0, life: 0.32, size: boss ? 1.5 : 1 });
      world.bursts.push({ kind: 'shock', x, y, angle: 0, age: 0, life: 0.28, size: f.tuning.seven.splashRadius });
      world.bursts.push({ kind: 'scorch', x, y, angle: from, age: 0, life: 3.5, size: boss ? 62 : 40 });
      sparks({ kind: 'shard', x, y, z: boss ? 70 : 28, count: boss ? 34 : 20, speed: 330, lift: 260, life: 0.6, size: 6, color: TONE.ivory });
      sparks({ kind: 'spark', x, y, z: boss ? 70 : 28, count: 22, speed: 420, angle: from + Math.PI, spread: 1.3, lift: 80, life: 0.3, size: 3.6, color: TONE.sun });
      break;
    }
    case 'kill': {
      const [x, y] = toView(e.x, e.y);
      const big = e.kind === 'prelate';
      const high = big ? 110 : 46;
      sparks({ kind: 'shard', x, y, z: high, count: big ? 40 : 14, speed: big ? 280 : 170, lift: big ? 240 : 150, life: big ? 1 : 0.6, size: big ? 9 : 6.5, color: TONE.sun });
      sparks({ kind: 'spark', x, y, z: high, count: big ? 26 : 6, speed: big ? 360 : 200, lift: 90, life: 0.3, size: 2.8, color: TONE.ivory });
      sparks({ kind: 'smoke', x, y, z: high, count: big ? 14 : 3, speed: 30, lift: 70, life: 0.8, size: big ? 16 : 8, color: TONE.black });
      // La lanterne jette sa dernière lueur.
      world.bursts.push({ kind: 'gutter', x, y: y - high, angle: world.random() * 3, age: 0, life: 0.22, size: big ? 2.4 : 1 });
      if (!big) break;
      world.camera.shake(1);
      world.bursts.push({ kind: 'shock', x, y, angle: 0, age: 0, life: 0.7, size: 330 });
      break;
    }
    case 'spawn': {
      const [x, y] = toView(e.x, e.y);
      sparks({ kind: 'dust', x, y, count: 8, speed: 70, life: 0.45, size: 9, color: TONE.dust });
      if (e.kind !== 'prelate') break;
      world.camera.shake(0.6);
      world.bursts.push({ kind: 'entrance', x: 1090, y: 182, angle: 0, age: 0, life: 1.5, size: 1 });
      world.bursts.push({ kind: 'shock', x, y, angle: 0, age: 0, life: 0.55, size: 150 });
      break;
    }
    case 'telegraph': {
      // La cloche du Sonneur n'est pas un danger : elle a sa propre réponse (react-foes.ts).
      if (e.attack === 'toll') break;
      const [x, y] = toView(e.x, e.y);
      const high = world.foes.get(e.enemy)?.kind === 'prelate' ? 112 : 42;
      world.bursts.push({ kind: 'ping', x, y: y - high, angle: 0, age: 0, life: 0.24, size: high > 80 ? 46 : 26, color: TONE.danger });
      break;
    }
    case 'strike': {
      const [x, y] = toView(e.x, e.y);
      const foe = world.foes.get(e.enemy);
      if (e.attack === 'sweep' || e.attack === 'spin') world.camera.shake(0.3);
      if (e.attack === 'charge' || e.attack === 'rush') sparks({ kind: 'dust', x, y, count: 9, speed: 90, life: 0.4, size: 9, color: TONE.dust });
      if (e.attack === 'thrust' && foe) world.bursts.push({ kind: 'swipe', x, y: y - 16, angle: foe.facing, age: 0, life: 0.1, size: 46 });
      break;
    }
    default:
      break;
  }
};
