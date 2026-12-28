// La procession : huit pénitents, puis des vagues, le Prélat, et le sifflet du train.
import type { GameEvent } from './events.ts';
import { dist } from './math.ts';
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
  // Rien n'apparaît à moins de 200 px d'Alma : on passe alors de l'autre côté.
  const far = (x: number, y: number, other: number): number => (dist(s.alma.x, s.alma.y, x, y) < w.clear ? other : x);
  if (s.clock === w.bossAt) spawnEnemy(s, t, 'prelate', far(w.bossX, w.bossY, t.arena.width - w.bossX), w.bossY, ev);
  const hurried = t.rules.whistle && s.clock >= w.whistleAt;
  if (hurried && s.clock === w.whistleAt) ev.push({ type: 'whistle' });
  if (s.clock % (hurried ? w.whistleInterval : w.interval) !== 0) return;
  s.wave++;
  const list = s.wave % 2 === 1 ? ODD : EVEN;
  // Une place reste au Prélat tant qu'il n'est pas arrivé.
  const reserved = s.clock < w.bossAt ? 1 : 0;
  const room = (hurried ? w.whistleCap : w.cap) - reserved - s.enemies.filter((e) => e.hp > 0).length;
  list.slice(0, Math.max(0, room)).forEach((kind, i) => {
    const right = rand(s) < 0.5;
    const y = 110 + i * 125;
    spawnEnemy(s, t, kind, far(right ? w.rightX : w.leftX, y, right ? w.leftX : w.rightX), y, ev);
  });
};
