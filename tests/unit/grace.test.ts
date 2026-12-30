// GDD § 9 : ruée partie ou en recharge, les annonces attendent si aucune marche ne sort Alma de ce qui vient.
// Chaque scène est jouée deux fois : avec la règle, il reste une sortie ; sans elle, il n'y en a pas.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step, TAU } from '../../src/core/index.ts';
import type { GameEvent, GameState, Input, Tuning } from '../../src/core/index.ts';
import { count, emptyGame, statue } from './helpers.ts';

const off: Tuning = { ...T, recheck: 1e9 };

/** Alma en (x, y), ruée en recharge pour longtemps. */
const spent = (x: number, y: number, dashCooldown = 600): GameState => {
  const s = emptyGame();
  Object.assign(s.alma, { x, y, dashCooldown });
  return s;
};

/** Un ennemi qui vient d'annoncer (ou annonce depuis `time` pas). */
const telling = (s: GameState, kind: 'prelate' | 'duelist' | 'penitent', x: number, y: number,
  attack: 'censer' | 'rush' | 'spin' | 'thrust' | 'wave', duration: number, time = 0) => {
  const e = statue(s, kind, x, y, Math.atan2(s.alma.y - y, s.alma.x - x));
  return Object.assign(e, { stun: 0, phase: 'tele' as const, attack, duration, base: duration, time });
};

const play = (s: GameState, t: Tuning, steps: number, input: (s: GameState, i: number) => Partial<Input>) => {
  const events: GameEvent[] = [];
  let state = s;
  for (let i = 0; i < steps; i++) {
    const r = step(state, { ...NO_INPUT, ...input(state, i) }, t);
    state = r.state;
    events.push(...r.events);
  }
  return { state, events };
};

/** Vrai si, après le temps de réagir, une marche droite dans l'une de seize directions évite tout coup. */
const walksOut = (start: GameState, t: Tuning, before: (i: number) => Partial<Input> = () => ({})): boolean =>
  Array.from({ length: 16 }, (_, k) => (k * TAU) / 16).some((angle) => {
    const way = { moveX: Math.cos(angle), moveY: Math.sin(angle) };
    return count(play(structuredClone(start), t, 100, (_, i) => (i < T.recheck ? before(i) : way)).events, 'hurt') === 0;
  });

describe('les annonces attendent quand la ruée est partie', () => {
  it('encensoir trop large pour en sortir à temps : il reste en l’air, et le Prélat attend avec lui', () => {
    const scene = spent(400, 360);
    telling(scene, 'prelate', 1100, 360, 'censer', T.boss.tele.censer);
    scene.zones.push({ x: 400, y: 360, r: 200, time: 1, delay: T.boss.tele.censer, hold: 0 });
    const r = play(structuredClone(scene), T, T.recheck, () => ({}));
    const waited = r.events.find((e) => e.type === 'wait')!;
    expect(waited.type === 'wait' && waited.steps).toBeGreaterThan(0);
    // Le pas de la décision est déjà décompté de la zone.
    expect(r.state.enemies[0]!.duration).toBe(T.boss.tele.censer + r.state.zones[0]!.hold + 1);
    expect([walksOut(scene, T), walksOut(scene, off)]).toEqual([true, false]);
  });
  it('avec la ruée prête, rien n’attend', () => {
    const scene = spent(400, 360, 0);
    telling(scene, 'prelate', 1100, 360, 'censer', T.boss.tele.censer);
    scene.zones.push({ x: 400, y: 360, r: 200, time: 1, delay: T.boss.tele.censer, hold: 0 });
    expect(count(play(scene, T, T.recheck, () => ({})).events, 'wait')).toBe(0);
  });
  it('ruée d’Alma partie droit sur le duelliste : la sienne attend', () => {
    const scene = spent(445, 360, 0);
    telling(scene, 'duelist', 300, 360, 'rush', T.minions.duelist.tele);
    // La ruée part avant qu'elle ait vu l'annonce et la pose sur lui.
    const go = (i: number): Partial<Input> => (i === T.recheck - 3 ? { moveX: -1, dash: true } : {});
    expect(count(play(structuredClone(scene), T, T.recheck, (_, i) => go(i)).events, 'wait')).toBe(1);
    expect([walksOut(scene, T, go), walksOut(scene, off, go)]).toEqual([true, false]);
  });
  it('un second coup qui ferme la sortie du premier : les deux attendent autant', () => {
    const scene = spent(500, 360);
    telling(scene, 'prelate', 400, 360, 'spin', 40, 20);
    telling(scene, 'penitent', 560, 360, 'thrust', T.minions.penitent.tele);
    const r = play(structuredClone(scene), T, T.recheck, () => ({}));
    const [boss, penitent] = r.state.enemies;
    const waited = boss!.duration - 40;
    expect(waited).toBeGreaterThan(0);
    expect(penitent!.duration - T.minions.penitent.tele).toBe(waited);
    expect([walksOut(scene, T), walksOut(scene, off)]).toEqual([true, false]);
  });
  it('l’onde va plus vite qu’Alma : dans un coin, elle attend que la ruée soit revenue', () => {
    const scene = spent(1266, 14, 90);
    telling(scene, 'prelate', 1140, 120, 'wave', T.boss.tele.wave);
    // S'écarter dans une direction, puis ruer vers lui à travers l'anneau quand il approche.
    const escapes = (t: Tuning): boolean => Array.from({ length: 16 }, (_, k) => (k * TAU) / 16).some((angle) => {
      const out = play(structuredClone(scene), t, 150, (s, i) => {
        const [a, boss, ring] = [s.alma, s.enemies[0]!, s.rings[0]];
        const d = Math.hypot(boss.x - a.x, boss.y - a.y);
        if (ring && ring.r > d - 50 && a.dashCooldown === 0) return { moveX: (boss.x - a.x) / d, moveY: (boss.y - a.y) / d, dash: true };
        return i < T.recheck ? {} : { moveX: Math.cos(angle), moveY: Math.sin(angle) };
      });
      return count(out.events, 'strike') > 0 && count(out.events, 'hurt') === 0;
    });
    expect(count(play(structuredClone(scene), T, T.recheck, () => ({})).events, 'wait')).toBe(1);
    expect([escapes(T), escapes(off)]).toEqual([true, false]);
  });
});
