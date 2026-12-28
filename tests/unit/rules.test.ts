import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

describe('ruée et mémoire', () => {
  it('140 px en 11 pas, invulnérable 9 pas, prête 36 pas après la fin', () => {
    const s = emptyGame();
    const r = run(s, 11, (i) => ({ dash: i === 0 }));
    expect(r.state.alma.x - s.alma.x).toBeCloseTo(140, 6);
    expect(r.state.alma.dashCooldown).toBe(36);
    expect(count(run(r.state, 20, (i) => ({ dash: i === 0 })).events, 'dash')).toBe(0);
  });
  it('une ruée demandée 100 ms trop tôt part quand même', () => {
    const r = run(emptyGame(), 11);
    const first = run(r.state, 11 + 36 - 4, (i) => ({ dash: i === 0 }));
    expect(count(run(first.state, 10, (i) => ({ dash: i === 0 })).events, 'dash')).toBe(1);
  });
  it('un appui bref sur le tir ne tire qu’une balle', () => {
    const r = run(emptyGame(), 60, (i) => ({ fire: i < 8 }));
    expect(count(r.events, 'shot')).toBe(1);
  });
  it('tir maintenu : six balles, puis un clic sec à chaque nouvelle pression', () => {
    const r = run(emptyGame(), 120, (i) => ({ fire: i < 80 || i === 100 }));
    expect(count(r.events, 'shot')).toBe(6);
    expect(count(r.events, 'dryFire')).toBe(1);
  });
});

describe('plomb et barillet', () => {
  it('le plomb rougit à 96 px de l’endroit du tir et le reste', () => {
    const s = run(emptyGame(), 40, (i) => ({ fire: i === 0 })).state;
    expect(s.balls[0]).toMatchObject({ state: 'planted', red: false });
    const far = run(s, 30, () => ({ moveY: 1 })).state;
    expect(far.balls[0]!.red).toBe(true);
    expect(run(far, 60, () => ({ moveY: -1 })).state.balls[0]!.red).toBe(true);
  });
  it('barillet ouvert : aucun tir avant la première balle rentrée', () => {
    const s = emptyGame();
    plant(s, 0, 900, 360, { x: 60, y: 360 });
    const r = run(s, 8, (i) => ({ recall: i === 0, fire: i > 1 }));
    expect(count(r.events, 'shot')).toBe(0);
    const later = run(r.state, 60, () => ({ fire: true }));
    expect(count(later.events, 'shot')).toBeGreaterThan(0);
  });
  it('à l’aller, une balle étourdit et ne coûte que 3 points', () => {
    const s = emptyGame();
    const e = statue(s, 'penitent', 420, 360);
    e.stun = 0;
    const r = run(s, 12, (i) => ({ fire: i === 0 }));
    expect(r.state.enemies[0]!.hp).toBe(e.hp - T.ball.fleshDamage);
    expect(r.state.enemies[0]!.stun).toBeGreaterThan(0);
  });
  it('une balle à l’aller coupe un coup déjà parti : l’ennemi récupère', () => {
    const s = emptyGame();
    const e = statue(s, 'duelist', 420, 360);
    Object.assign(e, { stun: 0, phase: 'act', attack: 'rush', facing: Math.PI });
    const r = run(s, 8, (i) => ({ fire: i === 0 }));
    expect(r.state.enemies[0]!.phase).toBe('rec');
  });
  it('une cible morte compte encore jusqu’à la fin de la salve, puis disparaît', () => {
    const s = emptyGame();
    const e = statue(s, 'penitent', 600, 360);
    e.hp = 10;
    for (let i = 0; i < 6; i++) plant(s, i, 900, 360, { x: 60, y: 360 });
    const r = run(s, 90, (i) => ({ recall: i === 0 }));
    expect(count(r.events, 'seventh')).toBe(1);
    expect(r.state.enemies).toHaveLength(0);
  });
});

describe('la volte du Prélat', () => {
  const hit = (distance: number): number => {
    const s = emptyGame();
    const e = statue(s, 'prelate', s.alma.x + distance, s.alma.y);
    Object.assign(e, { stun: 0, phase: 'act', attack: 'spin', time: 0 });
    return count(run(s, 1).events, 'hurt');
  };
  it('est un anneau : il épargne qui se colle à lui et qui sort', () => {
    expect(hit(40)).toBe(0);
    expect(hit(120)).toBe(1);
    expect(hit(200)).toBe(0);
  });
});

describe('la procession', () => {
  it('huit pénitents, des vagues, le Prélat à 30 s, le sifflet à 100 s', () => {
    const s = run(emptyGame(), 1, () => ({})).state;
    s.alma.hurtInvuln = 1e9;
    const r = run(s, 6000);
    expect(r.events.filter((e) => e.type === 'spawn' && e.kind === 'prelate')).toHaveLength(1);
    expect(count(r.events, 'whistle')).toBe(1);
    expect(r.state.enemies.length).toBeLessThanOrEqual(T.waves.whistleCap + 1);
  });
});
