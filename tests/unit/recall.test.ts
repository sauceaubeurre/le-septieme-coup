// GDD § 4, « Le rappel » et les cas limites de la salve.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

const FAR = { x: 60, y: 360 };
const loaded = (n: number, x = 1000): GameState => {
  const s = emptyGame();
  s.alma.x = 200;
  for (let i = 0; i < n; i++) plant(s, i, x, 360, FAR);
  return s;
};
/** Évènements avec le numéro d'entrée où ils sont sortis. */
const timed = (s: GameState, steps: number, input: (i: number) => Partial<Input>, t: Tuning = T) => {
  const out: (GameEvent & { at: number })[] = [];
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, { ...NO_INPUT, ...input(i) }, t);
    state = r.state;
    out.push(...r.events.map((e) => ({ ...e, at: i })));
  }
  return { state, events: out };
};

describe('le rappel', () => {
  it('part dans l’ordre du tir, une balle toutes les 50 ms', () => {
    const r = timed(loaded(6), 60, (i) => ({ recall: i === 0 }));
    expect(r.events.flatMap((e) => (e.type === 'launch' ? [[e.ball, e.at]] : [])))
      .toEqual([[0, 0], [1, 3], [2, 6], [3, 9], [4, 12], [5, 15]]);
  });
  it('est une salve même avec une seule balle', () => {
    const r = run(loaded(1), 60, (i) => ({ recall: i === 0 }));
    expect(count(r.events, 'recall')).toBe(1);
    expect(r.events.find((e) => e.type === 'salvoEnd')).toMatchObject({ balls: 1 });
    expect(r.state.balls.every((b) => b.state === 'chamber')).toBe(true);
  });
  it('une balle encore à l’aller finit sa course et attend la salve suivante', () => {
    const r = run(loaded(0), 40, (i) => ({ fire: i === 0, recall: i === 2 }));
    expect(count(r.events, 'recall')).toBe(0);
    expect(r.state.balls[0]!.state).toBe('planted');
  });
  it('une balle tirée pendant une salve n’en fait pas partie', () => {
    const s = loaded(2, 260);
    plant(s, 2, 1000, 360, FAR);
    const r = run(s, 80, (i) => ({ recall: i === 0, fire: i === 10, aim: Math.PI / 2 }));
    expect(count(r.events, 'shot')).toBe(1);
    expect(r.events.find((e) => e.type === 'salvoEnd')).toMatchObject({ balls: 3 });
  });
  it('une nouvelle salve attend la fin de la précédente', () => {
    const r = run(loaded(6), 90, (i) => ({ recall: i === 0 || i === 5 }));
    expect(count(r.events, 'recall')).toBe(1);
  });
  it('vise l’endroit où Alma est à chaque instant ; la variante garde le point de départ', () => {
    const t = structuredClone(T);
    t.rules.returnsFollow = false;
    const y = (tuning: Tuning): number =>
      run(loaded(1), 20, (i) => ({ recall: i === 0, moveY: 1 }), tuning).state.balls[0]!.y;
    expect(y(T)).toBeGreaterThan(375);
    expect(y(t)).toBeLessThan(366);
  });
  it('touche à 24 px du corps, pas au-delà', () => {
    const taken = (gap: number): number => {
      const s = loaded(1);
      const e = statue(s, 'penitent', 600, 360 + 16 + gap);
      return e.hp - (run(s, 60, (i) => ({ recall: i === 0 })).state.enemies[0]?.hp ?? 0);
    };
    expect(taken(23)).toBe(20);
    expect(taken(25)).toBe(0);
  });
  it('traverse murs, corps et boucliers, et touche chaque cible une fois par salve', () => {
    const s = loaded(1, 1276);
    statue(s, 'shield', 800, 360, Math.PI);
    statue(s, 'penitent', 500, 360);
    statue(s, 'penitent', 260, 360);
    const r = run(s, 90, (i) => ({ recall: i === 0 }));
    expect(count(r.events, 'hit')).toBe(3);
  });
  it('le rappel automatique attend que les six balles soient plantées', () => {
    const t = structuredClone(T);
    t.rules.emptyAutoRecall = true;
    expect(count(run(loaded(5), 10, undefined, t).events, 'recall')).toBe(0);
    expect(count(run(loaded(6), 10, undefined, t).events, 'recall')).toBe(1);
  });
  it('l’aperçu tenu ne change rien à la partie, et ne ralentit rien', () => {
    const s = loaded(6);
    statue(s, 'penitent', 600, 360).stun = 0;
    const a = run(s, 40, () => ({ preview: true })).state;
    expect(JSON.stringify(a)).toBe(JSON.stringify(run(s, 40).state));
  });
});
