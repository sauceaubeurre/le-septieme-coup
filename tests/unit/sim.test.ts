// Le simulateur : mêmes graines, mêmes combats ; et le contrôle d'équité sait dire « aucune sortie ».
import { describe, expect, it } from 'vitest';
import { PROFILES, profile } from '../../sim/bots/profiles.ts';
import { createChecker } from '../../sim/fairness/check.ts';
import type { Fairness } from '../../sim/fairness/check.ts';
import { fight } from '../../sim/fight.ts';
import { buildRows, tuningOf } from '../../sim/rows.ts';
import { DEFAULT_TUNING as T, ms, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameState, Tuning } from '../../src/core/index.ts';
import { emptyGame, statue } from './helpers.ts';

/** Joue sans toucher à rien et rend le verdict du contrôle. */
const judge = (s: GameState, steps: number, t: Tuning = T): Fairness => {
  const checker = createChecker(t, 1);
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, NO_INPUT, t);
    checker.add(state, NO_INPUT, r.state, r.events);
    state = r.state;
  }
  return checker.report;
};

/** Le Prélat vient d'annoncer son balayage, Alma à 90 px devant lui. */
const sweeping = (dashCooldown: number, t: Tuning = T): GameState => {
  const s = emptyGame();
  Object.assign(s.alma, { x: 550, y: 360, dashCooldown });
  const boss = statue(s, 'prelate', 640, 360, Math.PI);
  Object.assign(boss, { stun: 0, phase: 'tele', attack: 'sweep', duration: t.boss.tele.sweep });
  return s;
};

describe('le simulateur', () => {
  it('quatorze robots, et les lignes demandées', () => {
    expect(PROFILES).toHaveLength(14);
    const rows = buildRows(['base', 'ablation', 'auto']);
    expect(rows.filter((r) => r.group === 'base')).toHaveLength(14);
    expect(new Set(rows.filter((r) => r.group === 'ablation').map((r) => r.variant)).size).toBe(5);
  });
  it('même graine, même combat, avec ou sans contrôle d’équité', () => {
    const a = fight(profile('average'), 3, tuningOf('base'));
    const { fairness, ...b } = fight(profile('average'), 3, tuningOf('base'), true);
    expect(b).toEqual(a);
    expect(fairness!.hits).toBe(a.hits);
  });
  it('retirer une règle change les nombres, pas le réglage d’origine', () => {
    expect(tuningOf('noWhite').heat.white).toBe(1);
    expect(T.heat.white).toBe(2);
  });
  it('un balayage avec la ruée prête a une sortie à 300 ms', () => {
    const r = judge(sweeping(0), 90);
    expect(r).toMatchObject({ hits: 1, levels: { reactive: 1, none: 0 } });
  });
  it('annoncé 600 ms, sans ruée et à 90 px, il n’y en a pas : le contrôle le voit', () => {
    const short = structuredClone(T);
    short.boss.tele.sweep = ms(600);
    // Le recalage du moteur l'éviterait : on le retire pour éprouver le contrôle.
    short.boss.recheck = 1e9;
    const r = judge(sweeping(600, short), 90, short);
    expect(r.hits).toBe(1);
    expect(r.levels.reactive).toBe(0);
    expect(r.noDash).toBe(1);
  });
  it('annoncé 700 ms, il en a une même sans ruée', () => {
    expect(judge(sweeping(600), 90)).toMatchObject({ hits: 1, levels: { reactive: 1 } });
  });
});
