// Les trois phases du Prélat : aux deux tiers, l'escorte et la double charge ;
// au dernier tiers, l'armure pend pour de bon et il charge trois fois.
import type { GameEvent } from '../events.ts';
import { dist } from '../math.ts';
import { away, room } from '../room.ts';
import { spawnEnemy } from '../spawn.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState, Point } from '../types.ts';

/** Une armure qui ne se referme plus : bien plus de pas qu'un combat n'en compte. */
export const OPEN_FOR_GOOD = 1e9;

/** Foule au plafond : le pénitent le plus proche du Prélat quitte sa robe et revêt l'armure. */
const recruit = (s: GameState, e: Enemy, t: Tuning): Point | null => {
  if (room(s, t) > 0) return null;
  const free = s.enemies.filter((f) => f.kind === 'penitent' && f.hp > 0 && f.notches === 0);
  const near = free.sort((a, b) => dist(a.x, a.y, e.x, e.y) - dist(b.x, b.y, e.x, e.y))[0];
  if (near) s.enemies.splice(s.enemies.indexOf(near), 1);
  return near ?? null;
};

const escort = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  for (let i = 0; i < t.boss.escorts; i++) {
    const angle = e.facing + (i % 2 ? 1 : -1) * (Math.PI / 2);
    const at = recruit(s, e, t)
      ?? away(s, t, e.x + Math.cos(angle) * t.boss.escortRange, e.y + Math.sin(angle) * t.boss.escortRange);
    const guard = spawnEnemy(s, t, 'shield', at.x, at.y, ev);
    guard.guard = e.id;
    guard.facing = e.facing;
  }
};

export const updateStage = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const stage = e.hp <= e.maxHp * t.boss.third ? 3 : e.hp <= e.maxHp * t.boss.second ? 2 : 1;
  if (stage <= e.stage) return;
  if (e.stage === 1) escort(s, e, t, ev);
  e.stage = stage;
  if (stage === 3) e.open = OPEN_FOR_GOOD;
  // La phase neuve se montre aussitôt : la prochaine attaque est une charge.
  e.forced = true;
  e.rest = Math.min(e.rest, 30);
  ev.push({ type: 'phase', enemy: e.id, stage, x: e.x, y: e.y });
};
