// GDD § 4, « Toucher » et « Crans et Septième Coup » : bouclier, armure ouverte, recharge du boss.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T } from '../../src/core/index.ts';
import type { GameState, Side } from '../../src/core/index.ts';
import { sideOf } from '../../src/core/hit.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

const FAR = { x: 60, y: 360 };
const RAD = Math.PI / 180;

describe('le bouclier', () => {
  it('couvre 120° devant, offre 120° dans le dos, et les flancs entre les deux', () => {
    const e = statue(emptyGame(), 'shield', 640, 360, 0);
    const side = (deg: number): Side => sideOf(e, 640 + Math.cos(deg * RAD) * 100, 360 + Math.sin(deg * RAD) * 100, T);
    expect([0, 59, 61, 119, 121, 180, -59, -121].map(side))
      .toEqual(['front', 'front', 'flank', 'flank', 'back', 'back', 'front', 'back']);
  });
  it('balle plantée dedans, Alma passée derrière : elle le traverse, × 1 et un cran', () => {
    const s = emptyGame();
    s.alma.x = 900;
    const e = statue(s, 'shield', 640, 360, Math.PI);
    plant(s, 0, 622, 360, FAR);
    s.balls[0]!.host = e.id;
    const r = run(s, 40, (i) => ({ recall: i === 0 }));
    expect(r.events.find((x) => x.type === 'hit')).toMatchObject({ damage: 17, side: 'flank', notches: 1 });
  });
  it('porteur désarmé (armure ouverte) : ses balles se décrochent', () => {
    const s = emptyGame();
    const e = statue(s, 'shield', 640, 360);
    plant(s, 0, 622, 360, FAR);
    s.balls[0]!.host = e.id;
    e.open = 100;
    expect(run(s, 1).state.balls[0]).toMatchObject({ state: 'planted', host: -1 });
  });
  it('porteur mort : ses balles tombent au sol et restent rappelables', () => {
    const s = emptyGame();
    s.alma.x = 200;
    const e = statue(s, 'shield', 640, 360);
    plant(s, 0, 622, 360, FAR);
    s.balls[0]!.host = e.id;
    e.hp = 0;
    const fallen = run(s, 1).state;
    expect(fallen.enemies).toHaveLength(0);
    expect(fallen.balls[0]).toMatchObject({ state: 'planted', host: -1, x: 622 });
    expect(count(run(fallen, 40, (i) => ({ recall: i === 0 })).events, 'back')).toBe(1);
  });
});

/** Six balles sur un Prélat à beaucoup de vie, Alma à l'ouest. */
const sixOnBoss = (s: GameState): void => {
  for (let i = 0; i < 6; i++) plant(s, i, 1000, 360, FAR);
};
const bossGame = (): GameState => {
  const s = emptyGame();
  s.alma.x = 200;
  statue(s, 'prelate', 640, 360).hp = 1e6;
  return s;
};

describe('l’armure ouverte', () => {
  it('tient 3 s, fait tomber le bouclier, et tout fait × 1,5', () => {
    const s = bossGame();
    sixOnBoss(s);
    const open = run(s, 80, (i) => ({ recall: i === 0 })).state;
    expect(open.enemies[0]!.open).toBeGreaterThan(100);
    // Il regarde vers l'ouest : une balle venue de l'ouest arrive de face.
    open.alma.x = 1100;
    plant(open, 0, 300, 360, FAR);
    const r = run(open, 45, (i) => ({ recall: i === 0 }));
    expect(r.events.find((x) => x.type === 'hit')).toMatchObject({ damage: 26, side: 'flank' });
    expect(run(open, 180).state.enemies[0]!.open).toBe(0);
  });
  it('sur un boss, un Septième Coup au plus toutes les 4 s', () => {
    const s = bossGame();
    sixOnBoss(s);
    const first = run(s, 80, (i) => ({ recall: i === 0 }));
    expect(count(first.events, 'seventh')).toBe(1);
    sixOnBoss(first.state);
    const early = run(first.state, 80, (i) => ({ recall: i === 0 }));
    expect(count(early.events, 'seventh')).toBe(0);
    const rested = run(early.state, 120).state;
    sixOnBoss(rested);
    expect(count(run(rested, 80, (i) => ({ recall: i === 0 })).events, 'seventh')).toBe(1);
  });
  it('un seul Septième Coup par cible et par salve, et le compte repart de zéro', () => {
    const s = bossGame();
    sixOnBoss(s);
    const r = run(s, 120, (i) => ({ recall: i === 0 }));
    expect(count(r.events, 'seventh')).toBe(1);
    expect(r.state.enemies[0]).toMatchObject({ notches: 0, notchDamage: 0, sevenDone: false });
  });
  it('des crans à 0 point de dégâts n’existent pas : 1 au minimum', () => {
    const t = structuredClone(T);
    t.B = 1;
    const s = emptyGame();
    s.alma.x = 200;
    const e = statue(s, 'prelate', 640, 360, 0);
    plant(s, 0, 1000, 360, { x: 200, y: 360 }, false);
    expect(e.hp - run(s, 50, (i) => ({ recall: i === 0 }), t).state.enemies[0]!.hp).toBe(1);
  });
});
