// Le Thuriféraire : il va vers le plomb planté pour le refroidir, et jette une braise lente.
import type { GameEvent } from '../events.ts';
import { dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState, Point } from '../types.ts';
import { announce, attackCycle, mayAttack } from './cycle.ts';
import { giveGrace } from './grace.ts';
import { ahead } from './predict.ts';

const mean = (values: number[]): number => values.reduce((a, b) => a + b, 0) / values.length;

/** Vers le milieu du plomb planté, sinon à 260 px d'Alma ; jamais à moins de 170 px d'elle. */
const post = (s: GameState, e: Enemy, t: Tuning): Point => {
  const a = s.alma;
  const lead = s.balls.filter((b) => b.state === 'planted');
  const aim = lead.length ? { x: mean(lead.map((b) => b.x)), y: mean(lead.map((b) => b.y)) } : e;
  const d = dist(a.x, a.y, aim.x, aim.y) || 1;
  const reach = lead.length ? Math.max(d, t.thurifer.keep) : t.thurifer.hold;
  return { x: a.x + ((aim.x - a.x) / d) * reach, y: a.y + ((aim.y - a.y) / d) * reach };
};

/** La braise part vers l'endroit où Alma sera, et vole assez lentement pour qu'on la voie venir. */
const toss = (s: GameState, e: Enemy, t: Tuning): void => {
  const c = t.thurifer;
  const goal = ahead(s, t, Math.min(90, dist(e.x, e.y, s.alma.x, s.alma.y) / c.speed));
  const angle = Math.atan2(goal.y - e.y, goal.x - e.x);
  const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
  s.embers.push({
    id: s.nextId++, x: e.x + ux * e.radius, y: e.y + uy * e.radius, vx: ux * c.speed, vy: uy * c.speed,
    time: 0, returned: false,
  });
};

/** Toutes les 2,5 s, un nuage tombe au milieu du plomb planté, à distance. */
const cense = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const cloud = t.thurifer.cloud;
  if (e.censing > 0) e.censing--;
  const lead = s.balls.filter((b) => b.state === 'planted');
  if (!cloud.every || e.censing > 0 || !lead.length) return;
  e.censing = cloud.every;
  const [x, y] = [mean(lead.map((b) => b.x)), mean(lead.map((b) => b.y))];
  s.clouds.push({ x, y, time: 0, delay: cloud.delay, life: cloud.life });
  ev.push({ type: 'cloud', enemy: e.id, steps: cloud.delay, x, y });
};

export const updateThurifer = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const spec = t.minions.thurifer;
  e.time++;
  if (e.cooldown > 0) e.cooldown--;
  cense(s, e, t, ev);
  if (e.phase !== 'walk') {
    if (e.phase === 'tele' && e.time === t.recheck) giveGrace(s, t, e, ev);
    attackCycle(e, spec, ev, { strike: () => toss(s, e, t), rest: () => spec.rest });
    return;
  }
  const goal = post(s, e, t);
  const far = dist(e.x, e.y, goal.x, goal.y);
  if (far > 8) {
    e.x += ((goal.x - e.x) / far) * spec.speed;
    e.y += ((goal.y - e.y) / far) * spec.speed;
  }
  e.facing = Math.atan2(s.alma.y - e.y, s.alma.x - e.x);
  if (e.cooldown > 0 || dist(e.x, e.y, s.alma.x, s.alma.y) > t.thurifer.range || !mayAttack(s, t)) return;
  e.cooldown = t.thurifer.every;
  announce(e, 'ember', spec.tele, ev);
};
