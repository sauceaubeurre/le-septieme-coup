// Fait entrer un ennemi dans l'arène.
import type { GameEvent } from './events.ts';
import { rand } from './rng.ts';
import type { Tuning } from './tuning.ts';
import type { Enemy, EnemyKind, GameState } from './types.ts';

export const spawnEnemy = (s: GameState, t: Tuning, kind: EnemyKind, x: number, y: number, ev?: GameEvent[]): Enemy => {
  const spec = kind === 'prelate' ? t.boss : t.minions[kind];
  const enemy: Enemy = {
    id: s.nextId++, kind, x, y, radius: spec.radius,
    shielded: kind === 'prelate' || kind === 'shield',
    facing: Math.PI, hp: spec.hp, maxHp: spec.hp,
    phase: 'walk', time: 0, duration: 0, rest: 30 + rand(s) * 60, attack: 'thrust', run: 0,
    stun: 0, immune: 0, notches: 0, notchDamage: 0, notchAge: 0,
    sevenDone: false, sevenIn: 0, sevenCooldown: 0, open: 0, behind: 0,
  };
  s.enemies.push(enemy);
  ev?.push({ type: 'spawn', enemy: enemy.id, kind, x, y });
  return enemy;
};
