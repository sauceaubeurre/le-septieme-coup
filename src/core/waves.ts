// La procession : huit pénitents, puis des vagues, le Prélat, et le sifflet du train.
import type { GameEvent } from './events.ts';
import { rand } from './rng.ts';
import { spawnEnemy } from './spawn.ts';
import type { Tuning } from './tuning.ts';
import type { EnemyKind, GameState } from './types.ts';

export const spawnOpening = (s: GameState, t: Tuning): void => {
  for (let i = 0; i < 8; i++) spawnEnemy(s, t, 'penitent', 1020 + (i % 2) * 60, 150 + (i >> 1) * 140);
};

const ODD: readonly EnemyKind[] = ['penitent', 'penitent', 'penitent', 'penitent', 'duelist'];
const EVEN: readonly EnemyKind[] = ['shield', 'penitent', 'penitent', 'shield'];

export const updateWaves = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const w = t.waves;
  if (s.clock === w.bossAt) spawnEnemy(s, t, 'prelate', w.bossX, w.bossY, ev);
  const hurried = t.rules.whistle && s.clock >= w.whistleAt;
  if (hurried && s.clock === w.whistleAt) ev.push({ type: 'whistle' });
  if (s.clock % (hurried ? w.whistleInterval : w.interval) !== 0) return;
  s.wave++;
  const list = s.wave % 2 === 1 ? ODD : EVEN;
  const room = (hurried ? w.whistleCap : w.cap) - s.enemies.filter((e) => e.hp > 0).length;
  list.slice(0, Math.max(0, room)).forEach((kind, i) => {
    spawnEnemy(s, t, kind, rand(s) < 0.5 ? w.rightX : w.leftX, 110 + i * 125, ev);
  });
};
