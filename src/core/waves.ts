// La procession : huit pénitents, puis des vagues, le Prélat, et le sifflet du train.
import type { GameEvent } from './events.ts';
import { dist } from './math.ts';
import { rand } from './rng.ts';
import { room } from './room.ts';
import { enters, spawnEnemy } from './spawn.ts';
import type { Tuning } from './tuning.ts';
import type { MinionKind, GameState } from './types.ts';

/** Les premiers, déjà en rangs à l'entrée. */
export const spawnOpening = (s: GameState, t: Tuning): void => {
  t.waves.opening.forEach((kind, i) => {
    if (enters(kind, t)) spawnEnemy(s, t, kind, 1020 + (i % 2) * 60, 150 + (i >> 1) * 140);
  });
};

/** Un seul Sonneur et deux Thuriféraires à la fois : au-delà, un pénitent prend leur place. */
const allowed = (s: GameState, t: Tuning, kind: MinionKind): MinionKind => {
  const most = kind === 'ringer' ? t.waves.ringers : kind === 'thurifer' ? t.waves.thurifers : Infinity;
  return s.enemies.filter((e) => e.hp > 0 && e.kind === kind).length < most ? kind : 'penitent';
};

/** À 150 s, le train repart sans Alma, sauf si le Prélat est déjà tombé. */
const departure = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const { leaves, warning } = t.waves;
  if (!leaves || s.bossDown) return;
  if (s.clock === leaves - warning) ev.push({ type: 'departing', steps: warning });
  if (s.clock !== leaves) return;
  s.status = 'lost';
  ev.push({ type: 'departed' }, { type: 'lost' });
};

export const updateWaves = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const w = t.waves;
  departure(s, t, ev);
  // Rien n'apparaît à moins de 200 px d'Alma : on passe alors de l'autre côté.
  const far = (x: number, y: number, other: number): number => (dist(s.alma.x, s.alma.y, x, y) < w.clear ? other : x);
  if (s.clock === w.bossAt) spawnEnemy(s, t, 'prelate', far(w.bossX, w.bossY, t.arena.width - w.bossX), w.bossY, ev);
  const hurried = t.rules.whistle && s.clock >= w.whistleAt;
  if (hurried && s.clock === w.whistleAt) ev.push({ type: 'whistle' });
  if (s.clock % (hurried ? w.whistleInterval : w.interval) !== 0) return;
  const list = w.list[s.wave++ % w.list.length]!;
  list.slice(0, Math.max(0, room(s, t))).forEach((kind, i) => {
    const right = rand(s) < 0.5;
    const y = 110 + i * 125;
    const who = allowed(s, t, kind);
    if (enters(who, t)) spawnEnemy(s, t, who, far(right ? w.rightX : w.leftX, y, right ? w.leftX : w.rightX), y, ev);
  });
};
