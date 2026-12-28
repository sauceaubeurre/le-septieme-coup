// Les robots du Milestone 2 (pelle, cible, fils refroidis) et le contrôle d'équité sur les braises
// et les charges enchaînées.
import { describe, expect, it } from 'vitest';
import { pickTarget, wantsRecall } from '../../sim/bots/choice.ts';
import { createMemory } from '../../sim/bots/memory.ts';
import { profile } from '../../sim/bots/profiles.ts';
import { createRandom } from '../../sim/bots/random.ts';
import { swingAim } from '../../sim/bots/shovel.ts';
import { createChecker } from '../../sim/fairness/check.ts';
import type { Fairness } from '../../sim/fairness/check.ts';
import { buildRows, tuningOf } from '../../sim/rows.ts';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { emptyGame, plant, statue } from './helpers.ts';

const steady = { ...profile('average'), miss: 0, aimError: 0 };
const memory = () => createMemory(createRandom(1));

/** Une braise à 70 px à droite d'Alma, qui file vers elle. */
const emberClose = (s: GameState): void => {
  s.embers = [{ id: 50, x: 310, y: 360, vx: -T.thurifer.speed, vy: 0, time: 30, returned: false }];
};

/** Joue sans toucher à rien et rend le verdict du contrôle. */
const judge = (s: GameState, steps: number): Fairness => {
  const checker = createChecker(T, 1);
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, NO_INPUT, T);
    checker.add(state, NO_INPUT, r.state, r.events);
    state = r.state;
  }
  return checker.report;
};

describe('les robots du Milestone 2', () => {
  it('renvoie une braise vers le Thuriféraire, et ne pioche rien quand la pelle recharge', () => {
    const s = emptyGame();
    const thurifer = statue(s, 'thurifer', 700, 380);
    emberClose(s);
    const aim = swingAim(s, T, steady, memory(), [thurifer]);
    expect(aim).toBeCloseTo(Math.atan2(20, 460), 5);
    s.cards = { shovel: { wait: 30, uses: 1, charge: 0 } };
    expect(swingAim(s, T, steady, memory(), [thurifer])).toBeNull();
  });
  it('vise le Sonneur avant le Prélat, sauf s’il l’ignore', () => {
    const s = emptyGame();
    const boss = statue(s, 'prelate', 640, 360);
    const ringer = statue(s, 'ringer', 500, 150);
    const live = [boss, ringer];
    expect(pickTarget(s, T, steady, live, ringer, boss).kind).toBe('ringer');
    expect(pickTarget(s, T, { ...steady, prey: [] }, live, ringer, boss).kind).toBe('prelate');
  });
  it('rappelle sans attendre le plomb que l’encens a éteint, même l’encensoir parti', () => {
    const s = emptyGame();
    const e = statue(s, 'penitent', 900, 360);
    for (let i = 0; i < 6; i++) {
      plant(s, i, 900 + i, 380, { x: 240, y: 360 }, false);
      s.balls[i]!.doused = true;
    }
    const m = memory();
    s.clock = 40;
    expect(wantsRecall(s, T, steady, m, e)).toBe(true);
    expect(wantsRecall(s, T, { ...steady, reheat: false }, m, e)).toBe(false);
  });
});

describe('le contrôle d’équité', () => {
  it('attribue un coup de braise à la braise, avec une sortie à 300 ms', () => {
    const s = emptyGame();
    s.embers = [{ id: 50, x: 500, y: 360, vx: -T.thurifer.speed, vy: 0, time: 0, returned: false }];
    const r = judge(s, 120);
    expect(r).toMatchObject({ hits: 1, by: { 'thurifer ember': 1 }, levels: { reactive: 1, unknown: 0 } });
  });
  it('une charge enchaînée qui touche au pas où la suivante s’annonce reste évitable', () => {
    const s = emptyGame();
    const boss = statue(s, 'prelate', 793.3, 360, Math.PI);
    Object.assign(boss, { stun: 0, stage: 2, forced: true, rest: 0 });
    const r = judge(s, 120);
    expect(r).toMatchObject({ hits: 1, by: { 'prelate charge': 1 }, levels: { reactive: 1 } });
  });
});

describe('les lignes du Milestone 2', () => {
  it('retirer un élément change le réglage de la ligne, pas celui du jeu', () => {
    expect(tuningOf('noShovel').cards.map((c) => c.id)).toEqual(['nails']);
    expect(tuningOf('noThurifer').waves.list.flat()).not.toContain('thurifer');
    expect(tuningOf('ringerSwap').waves.ringers).toBe(0);
    expect(T.cards.map((c) => c.id)).toEqual(['shovel', 'nails']);
  });
  it('chaque groupe a ses lignes, les témoins pour trois joueurs', () => {
    expect(buildRows(['ladder']).map((r) => r.bot)).toEqual(['idle', 'panic', 'novice', 'average', 'expert']);
    expect(new Set(buildRows(['m2']).map((r) => r.bot))).toEqual(new Set(['novice', 'average', 'expert']));
  });
});
