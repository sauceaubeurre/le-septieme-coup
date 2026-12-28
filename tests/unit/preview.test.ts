// « L'aperçu montre exactement ce qui se passerait si personne ne bougeait » (ROADMAP) : 500 scènes au sort.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, previewRecall, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { emptyGame, statue } from './helpers.ts';

let seed = 7;
const rand = (): number => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const KINDS = ['penitent', 'shield', 'duelist', 'prelate'] as const;

const scene = (): GameState => {
  const s = emptyGame();
  s.alma.x = 60 + rand() * 1160;
  s.alma.y = 40 + rand() * 640;
  for (let k = 0; k < 8; k++) {
    const e = statue(s, KINDS[Math.floor(rand() * 4)]!, 80 + rand() * 1100, 60 + rand() * 600, rand() * 6.28 - 3.14);
    e.hp = 1e9;
  }
  for (let i = 0; i < 6; i++) {
    const red = rand() < 0.8;
    const host = rand() < 0.2 ? s.enemies.find((e) => e.shielded) : undefined;
    // Une balle froide : Alma n'a pas quitté l'endroit du tir.
    Object.assign(s.balls[i]!, {
      state: 'planted', order: i, red, hostAngle: 0, host: host?.id ?? -1,
      x: host ? host.x + Math.cos(host.facing) * host.radius : 20 + rand() * 1240,
      y: host ? host.y + Math.sin(host.facing) * host.radius : 20 + rand() * 680,
      fromX: red ? -500 : s.alma.x, fromY: red ? -500 : s.alma.y,
    });
  }
  return s;
};

describe('l’aperçu', () => {
  it('annonce exactement les touches, les dégâts et les crans du rappel', () => {
    for (let n = 0; n < 500; n++) {
      let s = scene();
      const preview = previewRecall(s, T);
      const wanted = preview.threads.flatMap((th) =>
        th.hits.map((h) => `${th.ball}>${h.enemy}:${h.damage}:${h.side}:${h.notch}`)).sort();
      const got: string[] = [];
      for (let i = 0; i < 100; i++) {
        const r = step(s, { ...NO_INPUT, recall: i === 0 }, T);
        s = r.state;
        for (const e of r.events) {
          if (e.type === 'hit') got.push(`${e.ball}>${e.enemy}:${e.damage}:${e.side}:${e.heat !== 'cold' && e.side !== 'front'}`);
        }
      }
      expect(got.sort(), `scène ${n}`).toEqual(wanted);
    }
  });
});
