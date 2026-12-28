// Le plomb planté et l'encens : ce qu'il a éteint, ce qu'un nuage menace, et ce que la salve tuerait.
import { dist } from '../../src/core/index.ts';
import type { Enemy, GameState, previewRecall, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

/** Les balles encore capables de donner un cran : toutes, moins celles que l'encens a éteintes. */
export const hotCount = (s: GameState): number => s.balls.filter((x) => !x.doused).length;

/** Un nuage qu'il voit tomber couvrira la moitié au moins de son plomb chaud : autant le rappeler avant. */
export const cloudComing = (s: GameState, t: Tuning, p: Profile, m: Memory): boolean => {
  const hot = s.balls.filter((b) => b.state === 'planted' && b.red);
  if (!p.cloudRecall || hot.length < 2) return false;
  return s.clouds.some((c) => c.time >= p.reaction && c.time < c.delay && !m.cloudBlind.has(`${c.x} ${c.y}`)
    && hot.filter((b) => dist(c.x, c.y, b.x, b.y) <= t.thurifer.chill).length * 2 >= hot.length);
};

export const lethal = (preview: ReturnType<typeof previewRecall>, e: Enemy): boolean => preview.threads
  .flatMap((th) => th.hits).filter((h) => h.enemy === e.id).reduce((sum, h) => sum + h.damage, 0) >= e.hp;
