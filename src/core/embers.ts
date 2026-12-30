// Les braises en vol. Elles blessent Alma ; renvoyées par la pelle, elles brûlent les siens.
import { blow } from './blow.ts';
import { damageEnemy } from './damage.ts';
import type { GameEvent } from './events.ts';
import { sideOf } from './hit.ts';
import { dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { Ember, GameState } from './types.ts';

/** Une braise renvoyée s'éteint sur le premier qu'elle touche ; un bouclier de face l'arrête net. */
const strikeBack = (s: GameState, m: Ember, t: Tuning, ev: GameEvent[]): boolean => {
  const hit = s.enemies.find((e) => e.hp > 0 && dist(e.x, e.y, m.x, m.y) <= e.radius + t.thurifer.radius);
  if (!hit) return false;
  if (sideOf(hit, m.x - m.vx, m.y - m.vy, t) === 'front') return true;
  const damage = Math.round(t.B * t.thurifer.backDamage * (hit.open > 0 ? t.seven.openFactor : 1) * t.boost);
  damageEnemy(s, hit, damage, ev);
  ev.push({ type: 'burn', enemy: hit.id, damage, x: hit.x, y: hit.y });
  return true;
};

export const updateEmbers = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const c = t.thurifer;
  s.embers = s.embers.filter((m) => {
    m.x += m.vx;
    m.y += m.vy;
    m.time++;
    if (m.x < 0 || m.x > t.arena.width || m.y < 0 || m.y > t.arena.height || m.time > c.life) return false;
    if (m.returned) return !strikeBack(s, m, t, ev);
    return !blow(s, t, ev, (x, y) => dist(x, y, m.x, m.y) <= c.radius + t.alma.radius);
  });
};
