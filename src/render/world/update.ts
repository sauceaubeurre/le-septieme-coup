// Une image : lire le journal, avancer les horloges, suivre ce qui bouge.
import { dist } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { toView } from '../projection.ts';
import { almaStance } from './pose.ts';
import { reactBoss, trackBoss } from './boss.ts';
import { trackFalls } from './falls.ts';
import { trackEscort } from './escort.ts';
import { reactAlma } from './react-alma.ts';
import { reactFight } from './react-fight.ts';
import { reactFoes } from './react-foes.ts';
import { reactGesture } from './react-gesture.ts';
import { reactLead } from './react-lead.ts';
import { smoke } from './smoke.ts';
import { trackFoes, trackGhosts, trackTrails } from './track.ts';
import { reactTrain, trackTrain } from './train.ts';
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

/** La pelle vient de finir de recharger : un éclat le dit. */
const shovelReady = (world: World, f: Frame): void => {
  const wait = f.state.cards['shovel']?.wait ?? 0;
  if (world.wait > 0 && wait === 0 && f.state.status === 'play') {
    const [x, y] = toView(f.state.alma.x, f.state.alma.y);
    world.bursts.push({ kind: 'ready', x, y, angle: 0, age: 0, life: 0.3, size: 1 });
  }
  world.wait = wait;
};

export const update = (world: World, f: Frame): void => {
  // Pendant le gel du Septième Coup, le décor s'arrête ; seul l'éclair continue.
  const live = f.state.freeze > 0 ? 0 : f.dt;
  world.fade(f.dt);
  for (const e of f.events) {
    reactLead(world, e);
    reactFight(world, e, f);
    reactAlma(world, e, f);
    reactFoes(world, e, f);
    reactGesture(world, e, f);
    reactBoss(world, e, f);
    reactTrain(world, e);
  }
  lean(world, f);
  const steps = world.tick(live);
  trackFoes(world, f);
  trackFalls(world, f);
  trackTrails(world, f);
  trackGhosts(world, f);
  trackEscort(world, f);
  trackBoss(world, f, live);
  trackTrain(world, f, steps);
  shovelReady(world, f);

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

  smoke(world, f, steps);
  world.rise = f.state.status === 'won' ? 1 : Math.min(1, f.state.clock / Math.max(1, f.tuning.waves.whistleAt));
  if (f.state.status === 'lost') world.dim = Math.min(1, world.dim + live * 1.1);
  world.started = true;
};
