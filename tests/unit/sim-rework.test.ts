// Les robots devant les nouveautés de la reprise (escorte, nuage, gerbe) et l'auteur des coups qu'elle apporte.
import { describe, expect, it } from 'vitest';
import { sidestep } from '../../sim/bots/burst.ts';
import { pickTarget, wantsRecall } from '../../sim/bots/choice.ts';
import { cloudComing } from '../../sim/bots/lead.ts';
import { createMemory, observe } from '../../sim/bots/memory.ts';
import { profile } from '../../sim/bots/profiles.ts';
import { createRandom } from '../../sim/bots/random.ts';
import { createChecker } from '../../sim/fairness/check.ts';
import type { Fairness } from '../../sim/fairness/check.ts';
import { tuningOf } from '../../sim/rows.ts';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { Enemy, GameState } from '../../src/core/types.ts';
import { emptyGame, plant, statue } from './helpers.ts';

const steady = { ...profile('average'), miss: 0, aimError: 0 };
const memory = () => createMemory(createRandom(1));

/** Le Prélat au dernier tiers, libre, dans l'état donné ; Alma où l'on dit. */
const scene = (boss: Partial<Enemy>, alma: { x: number; y: number }, at = { x: 640, y: 360 }): GameState => {
  const s = emptyGame();
  s.clock = T.waves.bossAt;
  Object.assign(statue(s, 'prelate', at.x, at.y, 0), { stun: 0, stage: 3, open: 1e9, hp: 1000, rest: 600, ...boss });
  Object.assign(s.alma, alma);
  return s;
};

/** Joue sans toucher à rien et rend le verdict du contrôle. */
const judge = (s: GameState, steps: number): Fairness => {
  const checker = createChecker(T, 1);
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, NO_INPUT, T);
    checker.add(state, NO_INPUT, r.state, r.events);
    state = r.state;
  }
  return checker.report;
};

describe('les robots de la reprise', () => {
  it('tue d’abord l’escorte, puis le Sonneur', () => {
    const s = scene({}, { x: 240, y: 360 });
    const [boss] = s.enemies;
    const ringer = statue(s, 'ringer', 500, 150);
    const guard = statue(s, 'shield', 640, 450);
    guard.guard = boss!.id;
    expect(pickTarget(s, T, steady, s.enemies, ringer, boss).id).toBe(guard.id);
    expect(pickTarget(s, T, { ...steady, prey: ['ringer', 'guard'] }, s.enemies, ringer, boss).id).toBe(ringer.id);
  });
  it('le témoin qui fuit les nuages rappelle quand il en voit un tomber sur son plomb chaud', () => {
    const flee = { ...steady, cloudRecall: true };
    const s = emptyGame();
    for (let i = 0; i < 3; i++) plant(s, i, 600 + i * 10, 400, { x: 240, y: 360 });
    s.clouds = [{ x: 610, y: 400, time: flee.reaction, delay: 30, life: 180 }];
    expect(cloudComing(s, T, flee, memory())).toBe(true);
    expect(cloudComing(s, T, steady, memory())).toBe(false);
    s.clouds[0]!.time = flee.reaction - 1;
    expect(cloudComing(s, T, flee, memory())).toBe(false);
  });
  it('fait un pas en travers sous la gerbe, et seulement sous elle', () => {
    const s = scene({ phase: 'tele', attack: 'burst', time: steady.reaction, duration: 30 }, { x: 840, y: 360 });
    const way = sidestep(s, T, steady, memory())!;
    expect(Math.abs(way[1])).toBeGreaterThan(Math.abs(way[0]));
    s.enemies[0]!.attack = 'sweep';
    expect(sidestep(s, T, steady, memory())).toBeNull();
  });
});

describe('les robots devant l’encens qui éteint et le balayage couronné', () => {
  it('n’attend pas plus de crans que le plomb encore vif n’en donne', () => {
    const s = emptyGame();
    const e = statue(s, 'penitent', 700, 360);
    for (let i = 0; i < 6; i++) plant(s, i, 900 + i * 4, 360, { x: 240, y: 360 }, i < 2);
    for (let i = 2; i < 6; i++) s.balls[i]!.doused = true;
    e.hp = 1e9;
    s.clock = 10;
    const m = memory();
    m.lastShot = 10;
    // Quatre éteintes sur six : deux crans au plus, il n'en attend pas six.
    expect(wantsRecall(s, T, steady, m, e)).toBe(true);
    expect(wantsRecall(s, T, { ...steady, reheat: false }, m, e)).toBe(false);
  });
  it('ne s’écarte pas d’une couronne dont il n’a pas vu l’annonce', () => {
    const at = (miss: number): number => {
      const m = memory();
      observe(m, { ...steady, miss }, [{ type: 'telegraph', enemy: 1, attack: 'burst', steps: 42, x: 0, y: 0 }], 0);
      observe(m, { ...steady, miss }, [{ type: 'strike', enemy: 1, attack: 'burst', x: 0, y: 0 }], 42);
      return m.burstAt;
    };
    expect([at(0), at(1) < 0]).toEqual([42, true]);
  });
});

describe('le contrôle d’équité, après la reprise', () => {
  const burst = { phase: 'tele', attack: 'burst', time: 0, duration: 30 } as const;
  it('attribue la braise de la corolle à la gerbe, à bout portant comme de loin', () => {
    for (const x of [690, 900]) {
      const r = judge(scene(burst, { x, y: 360 }), 120);
      expect([r.by, r.levels.unknown]).toEqual([{ 'prelate burst': 1 }, 0]);
    }
  });
  it('une charge qui touche au pas où elle annonce la gerbe reste une charge', () => {
    // Seul le seizième pas, qui atteint le mur, met Alma à portée.
    const s = scene({ phase: 'act', attack: 'charge', time: 0 }, { x: 1262, y: 403 }, { x: 1095, y: 360 });
    const r = judge(s, 16);
    expect([r.by, r.levels.unknown]).toEqual([{ 'prelate charge': 1 }, 0]);
  });
});

describe('les témoins de la reprise', () => {
  it('chacun ne retire que sa règle', () => {
    expect([tuningOf('noGuardShare').boss.guardShare, tuningOf('noBurst').boss.burst, tuningOf('noHeal').ringer.heal,
      tuningOf('noCloud').thurifer.cloud.every, tuningOf('noLeaves').waves.leaves]).toEqual([1, 0, 0, 0, 0]);
    expect([T.boss.guardShare, T.boss.burst, T.ringer.heal, T.waves.leaves]).toEqual([0.5, 8, 150, 9000]);
  });
});
