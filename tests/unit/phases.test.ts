// GDD § 9 : aux deux tiers, double charge et escorte ; au dernier tiers, armure ouverte et triple charge.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, ms, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameEvent, GameState } from '../../src/core/index.ts';
import { emptyGame, statue } from './helpers.ts';

/** Le Prélat libre, à 400 px d'Alma invulnérable, avec la part de vie donnée. */
const boss = (part: number): GameState => {
  const s = emptyGame();
  const e = statue(s, 'prelate', 800, 360, Math.PI);
  Object.assign(e, { stun: 0, hp: Math.floor(e.maxHp * part), rest: 60 });
  return s;
};
/** Fait vivre la scène ; Alma ne meurt pas et reste en place, ou de l'autre côté du boss s'il faut. */
const live = (s: GameState, steps: number, opposite = false): { s: GameState; events: GameEvent[] } => {
  const events: GameEvent[] = [];
  let state = s;
  for (let i = 0; i < steps; i++) {
    state.alma.hurtInvuln = 1e6;
    Object.assign(state.alma, { x: opposite && state.enemies[0]!.x < 560 ? 1040 : 240, y: 360 });
    const r = step(state, NO_INPUT, T);
    state = r.state;
    events.push(...r.events);
  }
  return { s: state, events };
};
const charges = (events: GameEvent[]) => events.filter((e) => e.type === 'telegraph' && e.attack === 'charge');

describe('les phases du Prélat', () => {
  it('au début, ni escorte ni armure ouverte', () => {
    const r = live(boss(0.9), 5);
    expect([r.s.enemies.length, r.s.enemies[0]!.stage, r.s.enemies[0]!.open]).toEqual([1, 1, 0]);
  });
  it('aux deux tiers : deux blindés d’escorte, et la charge part deux fois de suite', () => {
    const r = live(boss(0.6), ms(3500));
    expect(r.events.filter((e) => e.type === 'phase')).toMatchObject([{ stage: 2 }]);
    const guards = r.s.enemies.filter((e) => e.kind === 'shield');
    expect(guards.map((g) => g.guard)).toEqual([r.s.enemies[0]!.id, r.s.enemies[0]!.id]);
    expect(charges(r.events).slice(0, 2).map((e) => e.type === 'telegraph' && e.steps)).toEqual([ms(700), ms(600)]);
  });
  it('au dernier tiers : l’armure pend pour de bon, et il charge trois fois', () => {
    // Alma passe d'un côté à l'autre : aucune charge ne finit dans un mur.
    const r = live(boss(0.3), ms(4500), true);
    expect(r.s.enemies[0]!.open).toBeGreaterThan(1e8);
    expect(r.s.enemies.filter((e) => e.kind === 'shield')).toHaveLength(2);
    expect(charges(r.events).slice(0, 3)).toHaveLength(3);
    const first = r.events.findIndex((e) => e.type === 'telegraph' && e.attack === 'charge');
    const strikes = r.events.slice(first).filter((e) => e.type === 'strike' && e.attack === 'charge');
    expect(strikes.length).toBeGreaterThanOrEqual(3);
  });
  it('contre un mur, la série s’arrête et il reste sonné', () => {
    const s = boss(0.3);
    Object.assign(s.enemies[0]!, { x: 120, stage: 3, open: 1e9, phase: 'tele', attack: 'charge', time: 0, duration: 2, chain: 2, facing: Math.PI });
    const r = live(s, 30);
    expect(r.s.enemies[0]).toMatchObject({ chain: 0, phase: 'rec', duration: T.boss.charge.stunned });
  });
});
