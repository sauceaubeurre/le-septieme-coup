// Le départ du train (GDD § 4) : sa course se lit sur l'horloge de l'état, voitures comprises. 20 s avant, il
// s'ébranle ; à l'heure, il est sorti du ciel. Le Prélat tombé, il s'arrête et attend.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { RGB } from '../palette.ts';
import { mix, TONE } from '../palette.ts';
import type { World } from './world.ts';

/** Le pivot de la locomotive à quai, sa cheminée, et la course jusqu'à ce que la dernière voiture sorte. */
export const HOME = 262;
const CHIMNEY = -59;
const RUN = 1540;
const STEAM: RGB = mix(TONE.ivory, TONE.ground, 0.45);
/** Secondes avant le départ où le train siffle de nouveau. */
const WARNINGS = [10, 5] as const;

/** Où est le pivot de la locomotive : lent au démarrage, puis de plus en plus vite. */
export const trainX = (world: World): number => {
  const k = world.departure;
  return HOME + RUN * (0.12 * k + 0.88 * k * k) + world.lurch.x;
};

const steam = (world: World, count: number, size: number, x = trainX(world) + CHIMNEY): void => {
  world.particles.spray({
    kind: 'steam', x, y: 180, z: 84, count, speed: 46, angle: Math.PI, spread: 0.9, lift: 40, life: 1.6, size, color: STEAM,
  });
};

/** Un coup de sifflet se voit : trois traits au-dessus du dôme. */
const hoot = (world: World): void => {
  world.bursts.push({ kind: 'hoot', x: 0, y: 0, angle: 0, age: 0, life: 0.9, size: 1 });
  steam(world, 5, 9, trainX(world) - 108);
};

export const reactTrain = (world: World, e: GameEvent): void => {
  if (e.type === 'departing') {
    // Les attelages se tendent : un recul, puis il tire.
    world.lurch.v = -160;
    world.camera.shake(0.3);
    steam(world, 18, 13);
    hoot(world);
  } else if (e.type === 'departed') steam(world, 14, 14, 1262);
};

/** `steps` : les pas de 1/240 s écoulés pendant cette image. */
export const trackTrain = (world: World, f: Frame, steps: number): void => {
  const { leaves, warning } = f.tuning.waves;
  if (leaves && !f.state.bossDown) {
    const clock = f.previous.clock + (f.state.clock - f.previous.clock) * f.alpha;
    const before = world.departure;
    world.departure = Math.max(0, Math.min(1, (clock - (leaves - warning)) / warning));
    const left = (k: number): number => ((1 - k) * warning) / 60;
    for (const at of WARNINGS) if (left(before) > at && left(world.departure) <= at) hoot(world);
  }
  const rolling = world.departure > 0 && world.departure < 1 && !f.state.bossDown;
  // Le sifflet du Prélat (100 s) garde sa chaudière sous pression ; le départ la fait cracher.
  const rate = rolling ? 0.05 + 0.1 * world.departure : world.hurry > 0 ? 0.03 : 0;
  if (steps > 0 && world.random() < steps * rate) steam(world, 1, 11 + 5 * world.departure);
};
