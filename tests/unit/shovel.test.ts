// GDD § 8, le coup de pelle : un arc de 120° sur 85 px, 1 B, repousse de 100 px et renvoie les tirs.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, ms } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { count, emptyGame, run, statue } from './helpers.ts';

/** Alma en (240, 360), qui vise à droite, et donne un coup de pelle au premier pas. */
const dig = (s: GameState, steps = 20) => run(s, steps, (i) => ({ shovel: i === 0, aim: 0 }));
const hp = (s: GameState) => s.enemies.map((e) => e.maxHp - e.hp);

describe('le coup de pelle', () => {
  it('frappe devant, à portée, et pas derrière ni au loin', () => {
    const s = emptyGame();
    statue(s, 'penitent', 320, 360);
    statue(s, 'penitent', 270, 440);
    statue(s, 'penitent', 180, 360);
    statue(s, 'penitent', 375, 360);
    expect(hp(dig(s, 2).state)).toEqual([T.B, 0, 0, 0]);
  });
  it('projette un petit de 100 px, pousse à peine un gros, et ne bouge pas le boss', () => {
    const moved = (kind: 'penitent' | 'shield' | 'prelate'): number => {
      const s = emptyGame();
      statue(s, kind, 320, 360, 0);
      return Math.round(dig(s).state.enemies[0]!.x - 320);
    };
    expect([moved('penitent'), moved('shield'), moved('prelate')]).toEqual([100, 25, 0]);
  });
  it('de face, un bouclier ne laisse passer qu’un quart', () => {
    const s = emptyGame();
    statue(s, 'shield', 320, 360, Math.PI);
    expect(hp(dig(s, 2).state)).toEqual([Math.round(T.B * T.shield.front)]);
  });
  it('se recharge en 1,5 s', () => {
    const r = run(emptyGame(), ms(1500) + 2, (i) => ({ shovel: i % 10 === 0 }));
    expect(count(r.events, 'swing')).toBe(2);
  });
  it('pressée pendant sa recharge, répond aussitôt ; juste avant la fin, l’appui attend et part', () => {
    const r = run(emptyGame(), ms(1500), (i) => ({ shovel: i === 0 || i === 20 || i === ms(1500) - 3 }));
    expect([count(r.events, 'gestureDry'), count(r.events, 'swing')]).toEqual([1, 1]);
    expect(count(run(r.state, 6).events, 'swing')).toBe(1);
  });
  it('renvoie une braise dans la direction visée, qui brûle pour 2 B', () => {
    const s = emptyGame();
    const e = statue(s, 'thurifer', 700, 360);
    s.embers = [{ id: 500, x: 300, y: 360, vx: -T.thurifer.speed, vy: 0, time: 0, returned: false }];
    const r = dig(s, 60);
    expect(count(r.events, 'reflect')).toBe(1);
    expect(count(r.events, 'hurt')).toBe(0);
    expect(r.events.find((x) => x.type === 'burn')).toMatchObject({ enemy: e.id, damage: 2 * T.B });
    expect(r.state.embers).toEqual([]);
  });
});
