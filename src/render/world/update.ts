// Une image : lire le journal, avancer les horloges, suivre ce qui bouge.
import { dist } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { toView } from '../projection.ts';
import { almaStance } from './pose.ts';
import { reactAlma } from './react-alma.ts';
import { reactFight } from './react-fight.ts';
import { reactLead } from './react-lead.ts';
import { trackFoes, trackGhosts, trackTrails } from './track.ts';
import type { World } from './world.ts';

/** Au rappel, tout le décor penche de 2 px vers Alma. */
const lean = (world: World, f: Frame): void => {
  const flying = f.state.balls.filter((b) => b.state === 'return');
  if (flying.length === 0) return world.camera.pull(0, 0);
  const x = flying.reduce((sum, b) => sum + b.x, 0) / flying.length;
  const y = flying.reduce((sum, b) => sum + b.y, 0) / flying.length;
  const d = dist(x, y, f.state.alma.x, f.state.alma.y) || 1;
  world.camera.pull(((f.state.alma.x - x) / d) * 2, ((f.state.alma.y - y) / d) * 2);
};

const steam = (world: World, steps: number): void => {
  if (world.hurry === 0 || steps === 0 || world.random() > steps * 0.03) return;
  world.particles.spray({
    kind: 'smoke', x: 203, y: 180, z: 84, count: 1, speed: 46, angle: Math.PI, spread: 0.8, lift: 40,
    life: 1.6, size: 11, color: [0.55, 0.42, 0.4],
  });
};

export const update = (world: World, f: Frame): void => {
  // Pendant le gel du Septième Coup, le décor s'arrête ; seul l'éclair continue.
  const live = f.state.freeze > 0 ? 0 : f.dt;
  world.fade(f.dt);
  for (const e of f.events) {
    reactLead(world, e);
    reactFight(world, e, f);
    reactAlma(world, e, f);
  }
  lean(world, f);
  const steps = world.tick(live);
  trackFoes(world, f);
  trackTrails(world, f);
  trackGhosts(world, f);

  const stance = almaStance(f, world.time);
  const a = f.state.alma;
  const [x, y] = toView(a.x, a.y);
  const wind = {
    x: -stance.vx * 0.55 - (Math.cos(a.aim) >= 0 ? 1.7 : -1.7),
    y: -stance.vy * 0.55 + 0.1,
    ready: a.dash === 0 && a.dashCooldown === 0 && f.state.status !== 'lost',
    time: world.time,
  };
  const passes = world.started ? steps : 1;
  for (let i = 0; i < passes; i++) world.scarf.step(x - stance.flip * 3, Math.min(y, stance.y) - 37, wind);

  steam(world, steps);
  world.rise = f.state.status === 'won' ? 1 : Math.min(1, f.state.clock / Math.max(1, f.tuning.waves.whistleAt));
  if (f.state.status === 'lost') world.dim = Math.min(1, world.dim + live * 1.1);
  world.started = true;
};
