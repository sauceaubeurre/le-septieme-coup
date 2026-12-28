// Écarts entre le moteur et le GDD, signalés au lot 2 et NON corrigés.
// `it.fails` : la règle n'est pas tenue aujourd'hui. Quand elle le sera, retirer `.fails`.
// Le premier test de chaque paire prouve que la scène fonctionne.
import { describe, expect, it } from 'vitest';
import { createGame, DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { spawnEnemy } from '../../src/core/spawn.ts';
import { emptyGame } from './helpers.ts';

/** Fait tourner `steps` pas, Alma intouchable, et garde le maximum d'une mesure. */
const peak = (s: GameState, steps: number, measure: (s: GameState) => number): number => {
  let state = s;
  let max = 0;
  for (let i = 0; i < steps; i++) {
    state.alma.hurtInvuln = 1e9;
    state = step(state, NO_INPUT, T).state;
    max = Math.max(max, measure(state));
  }
  return max;
};

describe('GDD § 9 : « quatre ennemis au plus attaquent en même temps »', () => {
  const attackers = (): number => {
    const s = emptyGame();
    s.alma.x = 640;
    for (let k = 0; k < 10; k++) spawnEnemy(s, T, 'penitent', 640 + Math.cos(k * 0.628) * 56, 360 + Math.sin(k * 0.628) * 56);
    return peak(s, 600, (x) => x.enemies.filter((e) => e.phase === 'tele' || e.phase === 'act').length);
  };
  it('dix pénitents au contact attaquent', () => expect(attackers()).toBeGreaterThan(0));
  it('quatre au plus (aujourd’hui : 9)', () => expect(attackers()).toBeLessThanOrEqual(4));
});

describe('GDD § 9 : « rien n’apparaît à moins de 200 px d’Alma »', () => {
  const closest = (): number => {
    let s = createGame(3, T);
    let min = Infinity;
    for (let i = 0; i < 3000; i++) {
      Object.assign(s.alma, { x: 20, y: 360, hurtInvuln: 1e9 });
      const r = step(s, NO_INPUT, T);
      s = r.state;
      for (const e of r.events) if (e.type === 'spawn') min = Math.min(min, Math.hypot(e.x - 20, e.y - 360));
    }
    return min;
  };
  it('des vagues entrent par la gauche', () => expect(closest()).toBeLessThan(Infinity));
  it('jamais à moins de 200 px (aujourd’hui : 10 px)', () => expect(closest()).toBeGreaterThanOrEqual(200));
});

describe('GDD § 9 : « quatorze à l’écran au plus » avant le sifflet', () => {
  const alive = (): number => peak(createGame(3, T), 3000, (x) => x.enemies.filter((e) => e.hp > 0).length);
  it('la procession se remplit', () => expect(alive()).toBeGreaterThanOrEqual(14));
  it('jamais plus de 14 (aujourd’hui : 15, le Prélat ignore le plafond)', () => expect(alive()).toBeLessThanOrEqual(14));
});

describe('GDD § 9 : la charge ne sonne le Prélat que « contre un mur »', () => {
  /** Charge parallèle au mur du haut, à 30 px de lui : rien n'est sur sa route. */
  const travelled = (y: number): number => {
    let s = emptyGame();
    Object.assign(s.alma, { x: 200, y, hurtInvuln: 1e9 });
    Object.assign(spawnEnemy(s, T, 'prelate', 600, y), { phase: 'tele', attack: 'charge', time: 41, duration: 42, facing: Math.PI });
    for (let i = 0; i < 80 && s.enemies[0]!.phase !== 'rec'; i++) s = step(s, NO_INPUT, T).state;
    return 600 - s.enemies[0]!.x;
  };
  it('au milieu de l’arène, il charge sur 500 px', () => expect(travelled(360)).toBeGreaterThan(400));
  it('le long d’un mur aussi (aujourd’hui : 9 px puis 1,2 s sonné)', () => expect(travelled(30)).toBeGreaterThan(400));
});

describe('GDD § 4 : étourdir « interrompt son attaque » ; rien à interrompre pendant la récupération', () => {
  const nextAttack = (graze: boolean): number => {
    let s = emptyGame();
    s.alma.hurtInvuln = 1e9;
    const e = spawnEnemy(s, T, 'duelist', s.alma.x + 250, s.alma.y);
    Object.assign(e, { phase: 'rec', time: 0, duration: T.minions.duelist.recover, facing: Math.PI });
    for (let i = 0; i < 400; i++) {
      const r = step(s, { ...NO_INPUT, fire: graze && i === 0 }, T);
      s = r.state;
      if (r.events.some((x) => x.type === 'telegraph')) return i;
    }
    return Infinity;
  };
  it('le duelliste réattaque après sa récupération', () => expect(nextAttack(false)).toBeLessThan(400));
  it('une balle reçue ne l’avance pas (aujourd’hui : pas 59 au lieu de 171)', () => {
    expect(nextAttack(true)).toBeGreaterThanOrEqual(nextAttack(false));
  });
});
