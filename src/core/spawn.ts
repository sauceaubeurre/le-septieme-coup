// Fait entrer un ennemi dans l'arène.
import type { GameEvent } from './events.ts';
import { rand } from './rng.ts';
import type { Tuning } from './tuning.ts';
import type { Enemy, EnemyKind, GameState } from './types.ts';

const firstCooldown = (kind: EnemyKind, t: Tuning): number =>
  kind === 'ringer' ? t.ringer.first : kind === 'thurifer' ? t.thurifer.first : 0;
const firstCloud = (kind: EnemyKind, t: Tuning): number => (kind === 'thurifer' ? t.thurifer.cloud.first : 0);

/** La sorte peut-elle entrer ? Seule la suppression totale des pénitents, pour la mesure, en refuse une. */
export const enters = (kind: EnemyKind, t: Tuning): boolean => kind !== 'penitent' || t.rules.penitents;

export const spawnEnemy = (s: GameState, t: Tuning, kind: EnemyKind, x: number, y: number, ev?: GameEvent[],
  raised = false): Enemy => {
  const spec = kind === 'prelate' ? t.boss : t.minions[kind];
  const enemy: Enemy = {
    id: s.nextId++, kind, x, y, radius: spec.radius, rise: spec.rise,
    shielded: kind === 'prelate' || kind === 'shield',
    facing: Math.PI, hp: spec.hp, maxHp: spec.hp,
    phase: 'walk', time: 0, duration: 0, rest: 30 + rand(s) * 60, attack: 'thrust', run: 0, base: 0,
    stun: 0, immune: 0, notches: 0, notchDamage: 0, notchAge: 0,
    sevenDone: false, sevenIn: 0, sevenCooldown: 0, open: 0, behind: 0,
    cooldown: firstCooldown(kind, t), censing: firstCloud(kind, t), guard: 0, stage: 1, chain: 0, forced: false, share: 1,
    pushX: 0, pushY: 0, pushed: 0, rising: raised ? t.ringer.rising : 0,
  };
  s.enemies.push(enemy);
  ev?.push({ type: 'spawn', enemy: enemy.id, kind, x, y, ...(raised ? { raised } : {}) });
  return enemy;
};
