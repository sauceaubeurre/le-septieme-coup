// La mémoire de la scène : horloges à pas fixe, ressorts, éclats, traînées.
import type { ViewOptions } from '../contracts.ts';
import { createCamera } from '../fx/camera.ts';
import { createCalm, createFlashGate } from '../fx/flash.ts';
import { createParticles } from '../fx/particles.ts';
import { advance, createRandom, createStepper, spring, STEP } from '../fx/springs.ts';
import { createScarf } from './scarf.ts';
import type { Burst, FoeMemory, Ghost, TrailPoint } from './types.ts';

export const createWorld = (options: ViewOptions) => {
  const calm = createCalm();
  const random = createRandom();
  const stepper = createStepper();
  const world = {
    options,
    calm,
    random,
    time: 0,
    camera: createCamera(),
    particles: createParticles(createRandom(11)),
    flashes: createFlashGate(() => options.flashes && !calm()),
    scarf: createScarf(),
    foes: new Map<number, FoeMemory>(),
    trails: new Map<number, TrailPoint[]>(),
    bursts: [] as Burst[],
    ghosts: [] as Ghost[],
    nails: [] as ReturnType<typeof spring>[],
    barrel: spring(),
    /** Alma encaisse le recul d'une balle rentrée. */
    knock: spring(),
    barrelShake: 0, flashSun: 0, negative: 0, vignette: 0, shift: 1, hurry: 0, dim: 0, rise: 0,
    started: false,

    /** Avance les horloges de `dt` secondes ; rend le nombre de pas de 1/240 s. */
    tick(dt: number): number {
      const steps = stepper(dt);
      for (let i = 0; i < steps; i++) {
        world.time += STEP;
        world.camera.step();
        advance(world.barrel, 420, 24);
        advance(world.knock, 700, 24);
        // `forEach` saute les trous : deux vies perdues d'un coup ne laissent qu'un clou animé.
        world.nails.forEach((n) => advance(n, 520, 22));
        for (const foe of world.foes.values()) {
          advance(foe.pop, 620, 20);
          advance(foe.open, 300, 17);
        }
        if (i % 4 === 0) world.particles.step(STEP * 4);
      }
      const time = steps * STEP;
      for (const b of world.bursts) b.age += time;
      world.bursts = world.bursts.filter((b) => b.age < b.life);
      for (const g of world.ghosts) g.age += time;
      world.ghosts = world.ghosts.filter((g) => g.age < 0.2);
      for (const foe of world.foes.values()) {
        foe.flinch = Math.max(0, foe.flinch - time);
        foe.flash = Math.max(0, foe.flash - time);
      }
      world.shift = 1 + Math.max(0, world.shift - 1 - time * 7);
      world.barrelShake = Math.max(0, world.barrelShake - time);
      world.vignette = Math.max(0, world.vignette - time * 2);
      return steps;
    },

    /** Les éclairs vivent aussi pendant le gel du moteur. */
    fade(dt: number): void {
      world.flashSun = Math.max(0, world.flashSun - dt);
      world.negative = Math.max(0, world.negative - dt);
    },

    reset(): void {
      world.camera.reset();
      world.particles.reset();
      world.flashes.reset();
      world.scarf.reset();
      world.foes.clear();
      world.trails.clear();
      world.bursts.length = 0;
      world.ghosts.length = 0;
      world.nails.length = 0;
      Object.assign(world, { barrelShake: 0, flashSun: 0, negative: 0, vignette: 0, shift: 1, hurry: 0, dim: 0, rise: 0, started: false });
    },
  };
  return world;
};
export type World = ReturnType<typeof createWorld>;
