// Suite des écarts au GDD, côté plomb et barillet. Même convention que divergences.test.ts.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameEvent } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

describe('GDD § 4 : une balle plantée dans un bouclier « le traverse » si Alma est derrière', () => {
  /** Rappel de face ; la balle est déjà loin du Prélat quand Alma passe derrière, hors de sa ligne. */
  const scene = (dart: boolean): { away: number; events: GameEvent[] } => {
    const s = emptyGame();
    s.alma.x = 200;
    const boss = statue(s, 'prelate', 640, 360);
    plant(s, 0, 596, 360, { x: 60, y: 360 });
    s.balls[0]!.host = boss.id;
    const flying = run(s, 4, (i) => ({ recall: i === 0 })).state;
    const away = Math.hypot(flying.balls[0]!.x - 640, flying.balls[0]!.y - 360);
    if (dart) Object.assign(flying.alma, { x: 700, y: 100 });
    return { away, events: step(flying, NO_INPUT, T).events };
  };
  it('de face, elle repart sans le blesser', () => {
    const r = scene(false);
    expect(r.away).toBeGreaterThan(T.boss.radius + T.ball.backReach);
    expect(count(r.events, 'hit')).toBe(0);
  });
  it('loin de lui, elle ne le touche plus (aujourd’hui : 20 dégâts et un cran à 124 px)', () => {
    expect(count(scene(true).events, 'hit')).toBe(0);
  });
});

describe('GDD § 3 : « barillet vide : tirer fait un clic sec »', () => {
  /** Six tirs maintenus, on relâche, puis on appuie `gap` pas après le sixième. */
  const clicks = (gap: number): number => {
    const empty = run(emptyGame(), 46, () => ({ fire: true })).state;
    return count(run(empty, 40, (i) => ({ fire: i + 1 === gap })).events, 'dryFire');
  };
  it('200 ms après la sixième balle, le clic sonne', () => expect(clicks(12)).toBe(1));
  it('50 ms après aussi (aujourd’hui : silence pendant les 117 premières ms)', () => expect(clicks(3)).toBe(1));
});
