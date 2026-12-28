// Un pas pour tous les ennemis, puis ils se repoussent entre eux.
import type { GameEvent } from '../events.ts';
import { clamp, dist } from '../math.ts';
import type { Tuning } from '../tuning.ts';
import type { Enemy, GameState } from '../types.ts';
import { updateMinion } from './minion.ts';
import { updatePrelate } from './prelate.ts';

const separate = (e: Enemy, others: readonly Enemy[]): void => {
  for (const f of others) {
    if (f === e || f.hp <= 0) continue;
    const q = dist(f.x, f.y, e.x, e.y);
    const min = e.radius + f.radius + 4;
    if (q >= min || q === 0) continue;
    e.x += ((e.x - f.x) / q) * 0.8;
    e.y += ((e.y - f.y) / q) * 0.8;
  }
};

export const updateEnemies = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const e of s.enemies) {
    if (e.hp <= 0) continue;
    if (e.immune > 0) e.immune--;
    if (e.open > 0) e.open--;
    if (e.sevenCooldown > 0) e.sevenCooldown--;
    e.notchAge++;
    if (e.stun > 0) { e.stun--; continue; }
    if (e.kind === 'prelate') updatePrelate(s, e, t, ev);
    else {
      updateMinion(s, e, t, ev);
      separate(e, s.enemies);
    }
    // Le Prélat est large : à 20 px d'un côté, il sortait à moitié de l'écran. Même marge que sa charge.
    const side = e.kind === 'prelate' ? t.boss.charge.wall : 20;
    e.x = clamp(e.x, side, t.arena.width - side);
    e.y = clamp(e.y, 20, t.arena.height - 20);
  }
};
