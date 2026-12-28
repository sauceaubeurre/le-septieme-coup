// Critère ROADMAP : moins de 8 ms de calcul par image avec 28 ennemis. Ici, la part du moteur.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, previewRecall, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { emptyGame, plant, statue } from './helpers.ts';

/** 28 ennemis vivants et éveillés (un Prélat et les cinq autres à parts égales), six balles plantées, douze braises. */
/** La scène a déjà son Prélat : les vagues n'en font pas entrer un second. */
const T1 = { ...T, waves: { ...T.waves, bossAt: 1e9 } };

const crowded = (): GameState => {
  const s = emptyGame(T1);
  statue(s, 'prelate', 900, 360).stun = 0;
  for (let i = 0; i < 27; i++) {
    const kind = (['penitent', 'shield', 'duelist', 'ringer', 'thurifer'] as const)[i % 5]!;
    statue(s, kind, 420 + (i % 9) * 80, 120 + Math.floor(i / 9) * 220).stun = 0;
  }
  for (const e of s.enemies) e.hp = 1e9;
  for (let i = 0; i < 6; i++) plant(s, i, 1200, 100 + i * 100, { x: 60, y: 360 });
  for (let i = 0; i < 12; i++) s.embers.push({ id: 900 + i, x: 100 + i * 90, y: 60, vx: 0, vy: 0.5, time: 0, returned: i % 2 === 0 });
  return s;
};

const percentile = (sorted: number[], p: number): number => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))]!;

/** Durées triées, en ms, de `n` appels, après un premier tour de chauffe. */
const time = (n: number, call: (i: number) => void): number[] => {
  for (let i = 0; i < n; i++) call(i);
  return Array.from({ length: n }, (_, i) => {
    const start = performance.now();
    call(i);
    return performance.now() - start;
  }).sort((a, b) => a - b);
};

describe('temps de calcul dans la scène la plus chargée', () => {
  it('un pas et un aperçu tiennent loin sous 8 ms', () => {
    let s = crowded();
    let salvos = 0;
    const steps = time(3000, (i) => {
      s.alma.hurtInvuln = 1e9;
      const r = step(s, { ...NO_INPUT, moveY: i % 120 < 60 ? 1 : -1, fire: true, recall: i % 60 === 0, aim: i / 20 }, T1);
      s = r.state;
      salvos += r.events.filter((e) => e.type === 'recall').length;
    });
    const loaded = crowded();
    const previews = time(3000, () => void previewRecall(loaded, T1));
    console.log(`pas : médiane ${percentile(steps, 0.5).toFixed(3)} ms, 99 % ${percentile(steps, 0.99).toFixed(3)} ms, ` +
      `pire ${steps.at(-1)!.toFixed(2)} ms ; aperçu : médiane ${percentile(previews, 0.5).toFixed(3)} ms, ` +
      `99 % ${percentile(previews, 0.99).toFixed(3)} ms ; ${s.enemies.length} ennemis, ${salvos} salves`);
    expect(s.enemies.length).toBeGreaterThanOrEqual(28);
    expect(salvos).toBeGreaterThan(10);
    // Seuils larges : ils attrapent une régression d'un ordre de grandeur, pas le bruit d'une machine chargée.
    expect(percentile(steps, 0.99)).toBeLessThan(2);
    expect(percentile(previews, 0.99)).toBeLessThan(2);
  });
});
