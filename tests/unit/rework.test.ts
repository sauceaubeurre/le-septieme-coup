// La reprise du Milestone 2 (GDD § 4, 8 et 9) : train, cloche, encens jeté, escorte et naissances.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T } from '../../src/core/index.ts';
import type { Enemy, GameState } from '../../src/core/types.ts';
import { away } from '../../src/core/room.ts';
import { spawnEnemy } from '../../src/core/spawn.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

/** Arène vide après l'arrivée prévue du Prélat : les vagues ne gênent pas, la place du boss n'est plus gardée. */
const late = (): GameState => {
  const s = emptyGame();
  s.clock = T.waves.bossAt;
  s.alma.hurtInvuln = 1e9;
  return s;
};
const alive = (s: GameState, kind?: Enemy['kind']): Enemy[] => s.enemies.filter((e) => e.hp > 0 && (!kind || e.kind === kind));

describe('le train repart', () => {
  it('il prévient 20 s avant, puis le combat est perdu à 150 s', () => {
    const s = late();
    s.clock = T.waves.leaves - T.waves.warning - 1;
    expect(count(run(s, 1).events, 'departing')).toBe(1);
    s.clock = T.waves.leaves - 1;
    const r = run(s, 1);
    expect([r.state.status, count(r.events, 'departed'), count(r.events, 'lost')]).toEqual(['lost', 1, 1]);
  });
  it('il ne repart pas quand le Prélat est déjà tombé', () => {
    const s = late();
    Object.assign(s, { clock: T.waves.leaves - 1, bossDown: true });
    expect(run(s, 1).state.status).toBe('won');
  });
});

describe('la cloche menée au bout', () => {
  const tolled = (missing: number): number => {
    const s = late();
    const boss = statue(s, 'prelate', 900, 360);
    boss.hp = boss.maxHp - missing;
    spawnEnemy(s, T, 'ringer', 640, 100).cooldown = 0;
    const r = run(s, T.minions.ringer.tele + 2);
    expect(count(r.events, 'mend')).toBe(1);
    return r.state.enemies.find((e) => e.kind === 'prelate')!.maxHp - r.state.enemies.find((e) => e.kind === 'prelate')!.hp;
  };
  it('rend 150 PV au Prélat, sans dépasser son plein', () => {
    expect([tolled(400), tolled(100)]).toEqual([400 - T.ringer.heal, 0]);
  });
});

describe('l’encens jeté', () => {
  it('tombe 500 ms après l’annonce, au milieu du plomb planté, et le refroidit', () => {
    const s = late();
    spawnEnemy(s, T, 'thurifer', 1100, 80);
    plant(s, 0, 500, 500, { x: 60, y: 360 });
    const thrown = T.thurifer.cloud.first;
    const falling = run(s, thrown + T.thurifer.cloud.delay - 2);
    expect(falling.state.clouds).toMatchObject([{ x: 500, y: 500 }]);
    expect(falling.state.balls[0]!.red).toBe(true);
    const fallen = run(falling.state, 4);
    expect([fallen.state.balls[0]!.red, count(fallen.events, 'chill')]).toEqual([false, 1]);
  });
});

describe('l’escorte', () => {
  it('foule au plafond : deux pénitents proches du Prélat revêtent l’armure, sans dépasser le plafond', () => {
    const s = late();
    const boss = statue(s, 'prelate', 900, 360);
    Object.assign(boss, { stun: 0, hp: Math.floor(boss.maxHp * 0.6), rest: 600 });
    for (let i = 0; i < T.waves.cap - 1; i++) statue(s, 'penitent', i < 2 ? 900 : 200 + i * 40, i < 2 ? 300 + i * 120 : 80);
    const r = run(s, 1);
    expect([alive(r.state).length, alive(r.state, 'shield').length, alive(r.state, 'penitent').length])
      .toEqual([T.waves.cap, 2, T.waves.cap - 3]);
    expect(alive(r.state, 'penitent').every((e) => e.y === 80)).toBe(true);
  });
});

describe('les naissances', () => {
  it('aucune place demandée ne sort de l’arène ni ne reste à moins de 200 px d’Alma', () => {
    const s = late();
    const out = [[-80, 360], [1360, -40], [640, 800], [30, 30], [1275, 715], [640, 360]] as const;
    for (const [ax, ay] of [[640, 360], [40, 40], [1240, 690], [240, 360]] as const) {
      Object.assign(s.alma, { x: ax, y: ay });
      for (const [x, y] of [...out, [ax + 10, ay + 10]] as const) {
        const p = away(s, T, x, y);
        expect(p.x >= 30 && p.x <= T.arena.width - 30 && p.y >= 30 && p.y <= T.arena.height - 30).toBe(true);
        expect(Math.hypot(p.x - ax, p.y - ay)).toBeGreaterThanOrEqual(T.waves.clear - 1);
      }
    }
  });
});
