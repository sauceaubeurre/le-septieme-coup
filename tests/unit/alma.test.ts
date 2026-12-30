// GDD § 4, « Alma », et les cas limites qui la concernent.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, step, NO_INPUT } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

/** Un pénitent dont le coup part au pas suivant, sur Alma. */
const striking = (): GameState => {
  const s = emptyGame();
  const e = statue(s, 'penitent', s.alma.x + 50, s.alma.y);
  Object.assign(e, { stun: 0, phase: 'act', attack: 'thrust', facing: Math.PI, time: 0 });
  return s;
};

describe('Alma', () => {
  it('court à 260 px/s et ne sort pas de l’arène', () => {
    const s = emptyGame();
    expect(run(s, 60, () => ({ moveX: 1 })).state.alma.x - s.alma.x).toBeCloseTo(260, 6);
    expect(run(s, 600, () => ({ moveX: -1, moveY: -1 })).state.alma).toMatchObject({ x: 14, y: 14 });
  });
  it('une diagonale ne va pas plus vite', () => {
    const s = emptyGame();
    const a = run(s, 60, () => ({ moveX: 1, moveY: 1 })).state.alma;
    expect(Math.hypot(a.x - s.alma.x, a.y - s.alma.y)).toBeCloseTo(260, 6);
  });
  it('un coup plante un clou, puis 1 200 ms sans pouvoir être touchée', () => {
    const s = emptyGame();
    s.zones = [1, 20, 71, 74].map((delay) => ({ x: s.alma.x, y: s.alma.y, r: 50, time: 0, delay, hold: 0 }));
    const r = run(s, 80);
    expect(count(r.events, 'hurt')).toBe(2);
    expect(r.state.alma.hp).toBe(3);
  });
  it('le cinquième clou ferme le couvercle', () => {
    const s = emptyGame();
    s.alma.hp = 1;
    s.zones = [{ x: s.alma.x, y: s.alma.y, r: 50, time: 0, delay: 1, hold: 0 }];
    const r = run(s, 5);
    expect(r.state.status).toBe('lost');
    expect(count(r.events, 'lost')).toBe(1);
  });
  it('la ruée lancée au pas du coup protège', () => {
    expect(count(step(striking(), NO_INPUT, T).events, 'hurt')).toBe(1);
    expect(count(step(striking(), { ...NO_INPUT, dash: true }, T).events, 'hurt')).toBe(0);
  });
  it('la ruée est invulnérable 150 ms, pas une de plus', () => {
    const at = (delay: number): number => {
      const s = emptyGame();
      // Zone immense : la ruée n'en fait pas sortir, seule l'invulnérabilité protège.
      s.zones = [{ x: s.alma.x, y: s.alma.y, r: 2000, time: 0, delay, hold: 0 }];
      return count(run(s, 30, (i) => ({ dash: i === 0 })).events, 'hurt');
    };
    expect([at(1), at(9), at(10)]).toEqual([0, 0, 1]);
  });
  it('Alma et le Prélat qui tombent au même pas : victoire', () => {
    const s = emptyGame();
    s.alma.x = 200;
    s.alma.hp = 1;
    const boss = statue(s, 'prelate', 640, 360, Math.PI / 2);
    boss.hp = 1;
    plant(s, 0, 680, 360, { x: 60, y: 360 });
    s.zones = [{ x: 200, y: 360, r: 50, time: 0, delay: 1, hold: 0 }];
    const r = step(s, { ...NO_INPUT, recall: true }, T);
    expect(count(r.events, 'kill')).toBe(1);
    expect(count(r.events, 'hurt')).toBe(0);
    expect(run(r.state, 60).state.status).toBe('won');
  });
  it('une ruée demandée pendant le gel part à la reprise, et le monde n’a pas bougé', () => {
    const s = emptyGame();
    s.freeze = 6;
    s.enemies = [];
    const walker = statue(s, 'penitent', 900, 360);
    walker.stun = 0;
    const during = run(s, 6, (i) => ({ dash: i === 2 }));
    expect(count(during.events, 'dash')).toBe(0);
    expect(during.state.enemies[0]).toMatchObject({ x: 900, y: 360 });
    expect(during.state.alma.x).toBe(s.alma.x);
    expect(count(run(during.state, 1).events, 'dash')).toBe(1);
  });
});
