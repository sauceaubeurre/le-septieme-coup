// GDD § 9 : le Sonneur relève les morts, le Thuriféraire refroidit le plomb et jette sa braise.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, ms } from '../../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

/** Un ennemi libre d'agir, loin d'Alma. */
const free = (kind: 'ringer' | 'thurifer', x = 640, y = 360, t: Tuning = T): GameState => {
  const s = emptyGame(t);
  statue(s, kind, x, y, Math.PI, t).stun = 0;
  return s;
};
const penitents = (s: GameState) => s.enemies.filter((e) => e.kind === 'penitent');
const raised = (events: GameEvent[]) => events.filter((e) => e.type === 'spawn' && e.raised);

describe('le Sonneur', () => {
  it('sonne à 3 s, s’annonce 800 ms, puis toutes les 6 s relève trois pénitents loin d’Alma', () => {
    const r = run(free('ringer'), ms(3000) + ms(800) + 2);
    expect(r.events.filter((e) => e.type === 'telegraph')).toMatchObject([{ attack: 'toll', steps: ms(800) }]);
    expect(penitents(r.state)).toHaveLength(3);
    for (const p of penitents(r.state)) expect(Math.hypot(p.x - 240, p.y - 360)).toBeGreaterThanOrEqual(199);
    const again = run(r.state, ms(6000));
    expect(raised(again.events)).toHaveLength(3);
  });
  it('rouvre d’abord les tombes récentes, sauf près d’Alma', () => {
    const s = free('ringer');
    s.graves = [{ x: 900, y: 100 }, { x: 250, y: 360 }, { x: 800, y: 600 }];
    const r = run(s, ms(3800) + 2);
    const spots = r.events.filter((e) => e.type === 'spawn').map((e) => [e.x, e.y]);
    expect(spots.slice(0, 2)).toEqual([[800, 600], [900, 100]]);
    expect(r.state.graves).toEqual([{ x: 250, y: 360 }]);
  });
  it('une foule au plafond le fait taire, et une balle qui le traverse coupe sa cloche', () => {
    const full = free('ringer');
    for (let i = 0; i < 12; i++) statue(full, 'penitent', 1000, 60 + i * 50);
    expect(count(run(full, ms(5000)).events, 'telegraph')).toBe(0);
    const s = run(free('ringer', 600), ms(3000) + 5).state;
    expect(s.enemies[0]!.phase).toBe('tele');
    const cut = run(s, 30, (i) => ({ fire: i === 0, aim: 0 }));
    expect(cut.state.enemies[0]!.phase).toBe('walk');
    expect(count(run(cut.state, ms(1000)).events, 'spawn')).toBe(0);
  });
});

describe('le Thuriféraire', () => {
  it('jette une braise lente, annoncée 500 ms, qui plante un clou', () => {
    const r = run(free('thurifer'), ms(5000));
    const toss = r.events.find((e) => e.type === 'telegraph');
    expect(toss).toMatchObject({ attack: 'ember', steps: ms(500) });
    expect(count(r.events, 'hurt')).toBeGreaterThan(0);
    expect(T.thurifer.speed).toBeLessThan(T.alma.speed);
  });
  it('à moins de 90 px, le plomb planté s’éteint, et reste froid jusqu’à son retour', () => {
    const s = emptyGame();
    statue(s, 'thurifer', 900, 360);
    plant(s, 0, 980, 360, { x: 60, y: 360 });
    plant(s, 1, 900, 455, { x: 60, y: 360 });
    const r = run(s, 2);
    expect([r.state.balls[0]!.red, r.state.balls[1]!.red]).toEqual([false, true]);
    expect(count(r.events, 'chill')).toBe(1);
    expect(r.state.balls[0]!.doused).toBe(true);
    r.state.enemies = [];
    const walked = run(r.state, 30, () => ({ moveY: 1 })).state;
    expect([walked.balls[0]!.red, walked.balls[1]!.red]).toEqual([false, true]);
    // Rappelée, elle rentre et redevient une balle comme les autres.
    const home = run(walked, 90, (i) => ({ recall: i === 0 })).state;
    expect(home.balls[0]).toMatchObject({ state: 'chamber', doused: false });
  });
});
