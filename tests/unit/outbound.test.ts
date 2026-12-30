// GDD § 4, « L'aller » : cadence, portée, chair, décor.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { count, emptyGame, run, statue } from './helpers.ts';

/** Pas auxquels un évènement du type donné est émis, tir maintenu. */
const stepsOf = (s: GameState, type: 'shot' | 'plant', steps: number, fire: (i: number) => boolean): number[] => {
  const at: number[] = [];
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, { ...NO_INPUT, fire: fire(i) }, T);
    state = r.state;
    if (r.events.some((e) => e.type === type)) at.push(i);
  }
  return at;
};

describe('l’aller', () => {
  it('une balle toutes les 150 ms tant qu’on maintient', () => {
    expect(stepsOf(emptyGame(), 'shot', 90, () => true)).toEqual([0, 9, 18, 27, 36, 45]);
  });
  it('1 400 px/s, et la balle tombe au sol après 520 px', () => {
    const one = run(emptyGame(), 1, () => ({ fire: true })).state;
    expect(one.balls[0]!.x - one.alma.x).toBeCloseTo(1400 / 60, 6);
    const end = run(one, 60);
    expect(end.events.filter((e) => e.type === 'plant')).toMatchObject([{ where: 'ground' }]);
    expect(end.state.balls[0]!.x - one.alma.x).toBeGreaterThanOrEqual(520);
    expect(end.state.balls[0]!.x - one.alma.x).toBeLessThan(520 + 1400 / 60);
  });
  it('contre un mur, la balle se plante dans l’arène', () => {
    const r = run(emptyGame(), 60, (i) => ({ fire: i === 0, aim: Math.PI }));
    expect(r.events.filter((e) => e.type === 'plant')).toMatchObject([{ where: 'wall', x: 4 }]);
  });
  it('traverse la chair, à 4 px près', () => {
    const hp = (gap: number): number => {
      const s = emptyGame();
      // Sous les pieds de la balle : au-dessus, c'est le corps.
      const e = statue(s, 'penitent', 500, 360 - 16 - gap);
      return e.hp - run(s, 30, (i) => ({ fire: i === 0 })).state.enemies[0]!.hp;
    };
    expect([hp(3), hp(5)]).toEqual([T.ball.fleshDamage, 0]);
  });
  it('traverse deux corps alignés, et frappe chacun une fois', () => {
    const s = emptyGame();
    statue(s, 'penitent', 400, 360);
    statue(s, 'penitent', 460, 360);
    const r = run(s, 40, (i) => ({ fire: i === 0 }));
    expect(count(r.events, 'graze')).toBe(2);
    expect(count(r.events, 'plant')).toBe(1);
  });
  it('étourdit 350 ms, puis plus pendant 2 s', () => {
    const s = emptyGame();
    const e = statue(s, 'penitent', 400, 360);
    e.stun = 0;
    e.hp = 1000;
    s.alma.hurtInvuln = 1e9;
    const hit = run(s, 8, (i) => ({ fire: i === 0 })).state;
    expect(hit.enemies[0]!.stun).toBeGreaterThan(T.ball.stun - 8);
    const again = run(hit, 40, (i) => ({ fire: i === 30 }));
    expect(count(again.events, 'graze')).toBe(1);
    expect(again.state.enemies[0]!.stun).toBe(0);
    const later = run(again.state, 130, (i) => ({ fire: i === 120 }));
    expect(later.state.enemies[0]!.stun).toBeGreaterThan(0);
  });
  it('n’étourdit jamais le Prélat et ne coupe pas son coup', () => {
    const s = emptyGame();
    const boss = statue(s, 'prelate', 500, 360, Math.PI / 2);
    Object.assign(boss, { stun: 0, phase: 'tele', attack: 'wave', duration: 48 });
    const r = run(s, 12, (i) => ({ fire: i === 0 }));
    expect(count(r.events, 'graze')).toBe(1);
    expect(r.state.enemies[0]).toMatchObject({ stun: 0, phase: 'tele' });
  });
  it('dans le dos d’un bouclier, elle traverse la chair ; de face, elle s’y plante', () => {
    const where = (facing: number): number => {
      const s = emptyGame();
      statue(s, 'shield', 500, 360, facing);
      return count(run(s, 30, (i) => ({ fire: i === 0 })).events, 'graze');
    };
    expect([where(Math.PI), where(0)]).toEqual([0, 1]);
  });
});
