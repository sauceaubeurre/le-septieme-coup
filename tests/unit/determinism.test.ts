import { describe, expect, it } from 'vitest';
import { createGame, DEFAULT_TUNING, encodeInput, replay, step } from '../../src/core/index.ts';
import type { Input, Recording } from '../../src/core/index.ts';

/** Des entrées agitées, tirées d'une suite à graine propre au test. */
const script = (n: number): Input[] => {
  let a = 7;
  const r = (): number => ((a = (Math.imul(a, 48271) >>> 0) % 2147483647) / 2147483647);
  return Array.from({ length: n }, (_, i) => ({
    moveX: r() * 2 - 1, moveY: r() * 2 - 1, aim: r() * 6.28, fire: i % 40 < 30, dash: i % 70 === 0,
    recall: i % 90 === 89, preview: i % 90 > 60, shovel: i % 100 === 50,
  }));
};

describe('déterminisme', () => {
  const inputs = script(2600);
  it('une partie rejouée donne le même état à chaque pas', () => {
    const hashes: string[] = [];
    let s = createGame(42, DEFAULT_TUNING);
    for (const i of inputs) hashes.push(JSON.stringify((s = step(s, i, DEFAULT_TUNING).state)));
    const rec: Recording = { version: 2, seed: 42, tuning: DEFAULT_TUNING, changes: [], frames: inputs.map(encodeInput) };
    let index = 0;
    replay(JSON.parse(JSON.stringify(rec)) as Recording, (state) => expect(JSON.stringify(state)).toBe(hashes[index++]));
    expect(index).toBeGreaterThan(100);
  });
  it('une autre graine donne une autre partie', () => {
    const end = (seed: number) => {
      let s = createGame(seed, DEFAULT_TUNING);
      for (const i of inputs.slice(0, 600)) s = step(s, i, DEFAULT_TUNING).state;
      return JSON.stringify(s);
    };
    expect(end(1)).not.toBe(end(2));
    expect(end(3)).toBe(end(3));
  });
  it('step ne modifie jamais l’état reçu', () => {
    let s = createGame(5, DEFAULT_TUNING);
    for (const i of inputs.slice(0, 800)) {
      const before = JSON.stringify(s);
      const next = step(s, i, DEFAULT_TUNING).state;
      expect(JSON.stringify(s)).toBe(before);
      s = next;
    }
  });
});
