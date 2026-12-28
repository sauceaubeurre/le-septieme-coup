// La vie du Prélat vue d'en haut : la barre suit avec un ressort, la part perdue s'attarde, la part rendue
// par la cloche s'allume. Un coup sur un Prélat gardé tend les chaînes de son escorte.
import type { GameEvent } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import { spring } from '../fx/springs.ts';
import { TONE } from '../palette.ts';
import { toView } from '../projection.ts';
import type { World } from './world.ts';

export const createBar = () => ({ id: 0, fill: spring(), trail: 0, hold: 0, mendFrom: 0, mendAge: 9 });

export const reactBoss = (world: World, e: GameEvent, f: Frame): void => {
  if (e.type === 'mend') {
    const [x, y] = toView(e.x, e.y);
    const max = f.state.enemies.find((b) => b.id === e.enemy)?.maxHp ?? f.tuning.boss.hp;
    // La barre telle qu'on la voit, sans jamais descendre sous la vie d'avant le soin.
    world.bar.mendFrom = Math.max(world.bar.fill.x, (e.hp - f.tuning.ringer.heal) / max);
    world.bar.mendAge = 0;
    world.bursts.push({ kind: 'mend', x, y: y - 66, from: e.by, to: e.enemy, angle: 0, age: 0, life: 0.9, size: 1 });
    world.bursts.push({ kind: 'crosses', x, y: y - 40, to: e.enemy, angle: 0, age: 0, life: 1.4, size: 1 });
  } else if (e.type === 'hit' && e.kind === 'prelate') {
    if (f.state.enemies.some((b) => b.id === e.enemy && b.share < 1)) world.tug.v += 16;
  }
};

/** Après le journal : la barre rejoint la vie de l'état. */
export const trackBoss = (world: World, f: Frame, dt: number): void => {
  const boss = f.state.enemies.find((e) => e.kind === 'prelate');
  const bar = world.bar;
  if (boss && bar.id !== boss.id) Object.assign(bar, createBar(), { id: boss.id });
  if (!bar.id) return;
  // Mort et retiré : la barre finit de se vider avant de disparaître.
  const ratio = boss ? Math.max(0, Math.min(1, boss.hp / boss.maxHp)) : 0;
  const lost = bar.fill.target - ratio;
  if (lost > 1e-4) bar.hold = 0.4;
  bar.fill.target = ratio;
  bar.mendAge += dt;
  bar.hold = Math.max(0, bar.hold - dt);
  if (bar.trail < bar.fill.x) bar.trail = bar.fill.x;
  else if (bar.hold === 0) bar.trail = Math.max(ratio, bar.trail - dt * 0.55);
  // Quand une grosse part s'en va (le Septième Coup), la barre crache des étincelles.
  if (lost > 0.05) {
    world.particles.spray({ kind: 'spark', x: 430 + 420 * ratio, y: 56, z: 30, count: 9, speed: 130, lift: 50, life: 0.4, size: 2.6, color: TONE.sun });
  }
};
