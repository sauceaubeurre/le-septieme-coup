// La protection après un coup, et la parade : ce que coûte une grêle, et quand on redevient vulnérable.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING, ms } from '../../src/core/index.ts';
import type { GameState, Tuning } from '../../src/core/index.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

const tuned = (change: (t: Tuning) => void): Tuning => {
  const t = structuredClone(DEFAULT_TUNING);
  change(t);
  return t;
};
const LONG = tuned((t) => { t.alma.hurtInvuln = ms(1200); });

/** Huit braises immobiles et trois encensoirs superposés sur Alma. */
const hail = (s: GameState): void => {
  const { x, y } = s.alma;
  for (let i = 0; i < 8; i++) s.embers.push({ id: 500 + i, x, y, vx: 0, vy: 0, time: 0, returned: false });
  for (let i = 0; i < 3; i++) s.zones.push({ x, y, r: 62, time: 0, delay: 2, hold: 0 });
};

describe('la protection après un coup', () => {
  it('huit braises et trois zones superposées ne coûtent qu’un PV', () => {
    for (const t of [DEFAULT_TUNING, LONG]) {
      const s = emptyGame(t);
      hail(s);
      const r = run(s, 10, () => ({}), t);
      expect([r.state.alma.hp, count(r.events, 'hurt')]).toEqual([t.alma.hp - 1, 1]);
    }
  });
  it('1 200 ms : protégée aux pas 0 à 71, vulnérable au pas 72', () => {
    expect(LONG.alma.hurtInvuln).toBe(72);
    let s = emptyGame(LONG);
    const hurts: number[] = [];
    for (let k = 0; k <= 75; k++) {
      s.embers = [{ id: 900, x: s.alma.x, y: s.alma.y, vx: 0, vy: 0, time: 0, returned: false }];
      const r = run(s, 1, () => ({}), LONG);
      s = r.state;
      if (r.events.some((e) => e.type === 'hurt')) hurts.push(k);
    }
    expect(hurts).toEqual([0, 72]);
  });
  it('le gel du Septième Coup arrête aussi le décompte de la protection', () => {
    const s = emptyGame(LONG);
    s.alma.hurtInvuln = 30;
    s.freeze = 6;
    const r = run(s, 6, () => ({}), LONG);
    expect([r.state.alma.hurtInvuln, r.state.clock]).toEqual([30, 0]);
  });
  it('protégée, elle ne frôle pas : ni ruée qui frôle, ni soin gratuit après le coup', () => {
    let s = emptyGame(LONG);
    s.alma.hp = 3;
    // Une ruée part, puis un coup tombe pendant qu'elle dure : le double s'efface avec le coup.
    s = run(s, 1, () => ({ dash: true, moveX: 1 }), LONG).state;
    s.zones.push({ x: s.alma.x, y: s.alma.y, r: 400, time: 0, delay: 9, hold: 0 });
    const hit = run(s, 30, () => ({}), LONG);
    expect(count(hit.events, 'hurt')).toBe(1);
    const again = run(hit.state, 1, () => ({ dash: true, moveX: -1 }), LONG);
    again.state.embers.push({ id: 901, x: again.state.alma.ghostX, y: again.state.alma.ghostY, vx: 0, vy: 0, time: 0, returned: false });
    const after = run(again.state, 20, () => ({}), LONG);
    expect(count([...again.events, ...after.events], 'nearMiss')).toBe(0);
    expect(after.state.alma.ghost).toBe(0);
  });
});

/** Une braise à 100 px devant, qui fonce sur elle à 400 px/s. */
const incoming = (s: GameState): void => {
  s.alma.aim = 0;
  s.embers.push({ id: 700, x: s.alma.x + 100, y: s.alma.y, vx: -400 / 60, vy: 0, time: 0, returned: false });
};
const card = (range: number, active = 1, arc = 120, stun = 300): Tuning => tuned((t) => {
  t.cards = t.cards.map((c) => (c.effect.kind !== 'swing' ? c
    : { ...c, effect: { ...c.effect, range, active, arc: (arc * Math.PI) / 180, stun: ms(stun) } }));
});

const strikeAt = (t: Tuning, step: number) => {
  const s = emptyGame(t);
  incoming(s);
  const r = run(s, 60, (i) => ({ shovel: i === step }), t);
  return { reflected: count(r.events, 'reflect'), hurt: count(r.events, 'hurt') };
};

describe('la pelle contre une braise de face à 100 px', () => {
  it('la pelle de départ la manque au premier pas et la renvoie un pas plus tard', () => {
    expect(strikeAt(card(85), 0)).toEqual({ reflected: 0, hurt: 1 });
    expect(strikeAt(card(85), 1)).toEqual({ reflected: 1, hurt: 0 });
  });
  it('à 105 px, elle part au premier pas', () => {
    expect([strikeAt(card(105), 0), strikeAt(card(105), 1)]).toEqual([{ reflected: 1, hurt: 0 }, { reflected: 1, hurt: 0 }]);
  });
  it('une braise qui entre dans le geste après l’appui traverse à un pas actif, pas à six', () => {
    const late = (t: Tuning) => {
      const s = emptyGame(t);
      s.alma.aim = 0;
      s.embers.push({ id: 702, x: s.alma.x + 140, y: s.alma.y, vx: -400 / 60, vy: 0, time: 0, returned: false });
      const r = run(s, 60, (i) => ({ shovel: i === 0 }), t);
      return [count(r.events, 'reflect'), count(r.events, 'hurt')];
    };
    expect(late(card(105))).toEqual([0, 1]);
    expect(late(card(105, 6))).toEqual([1, 0]);
  });
  it('la parade de six pas renvoie une seule fois, y compris une braise née pendant l’appui', () => {
    expect([strikeAt(card(85, 6), 0), strikeAt(card(85, 6), 1)]).toEqual([{ reflected: 1, hurt: 0 }, { reflected: 1, hurt: 0 }]);
    const t = card(105, 6);
    const s = run(emptyGame(t), 1, () => ({ shovel: true, aim: 0 }), t).state;
    s.embers.push({ id: 701, x: s.alma.x + 60, y: s.alma.y, vx: -400 / 60, vy: 0, time: 0, returned: false });
    expect(count(run(s, 20, () => ({}), t).events, 'reflect')).toBe(1);
  });
});

describe('le test « Dégâts +20 % »', () => {
  const plus = tuned((t) => { t.boost = 1.2; });
  const volley = (t: Tuning) => {
    const s = emptyGame(t);
    s.alma.x = 200;
    const e = statue(s, 'prelate', 640, 360, Math.PI, t);
    e.hp = 1e6;
    statue(s, 'penitent', 640, 495, 0, t).hp = 1e6;
    for (let i = 0; i < 6; i++) plant(s, i, 1000, 360, { x: 60, y: 360 });
    return run(s, 90, (i) => ({ recall: i === 0 }), t).events;
  };
  const of = (ev: ReturnType<typeof volley>, type: 'hit' | 'seventh' | 'splash') =>
    ev.flatMap((e) => (e.type === type ? [e.damage] : []));
  it('les retours montent de 20 %, le Septième Coup en est la somme, sans second bonus', () => {
    const [a, b] = [volley(DEFAULT_TUNING), volley(plus)];
    expect(of(b, 'hit')).toEqual(of(a, 'hit').map((d) => Math.round(d * 1.2)));
    const sum = of(b, 'hit').reduce((x, y) => x + y, 0);
    expect(of(b, 'seventh')).toEqual([sum]);
    expect(of(b, 'splash')).toEqual([Math.round(sum / 2)]);
  });
  it('l’aller passe de 3 à 3,6, et la référence reste intacte', () => {
    const graze = (t: Tuning): number => {
      const s = emptyGame(t);
      const e = statue(s, 'penitent', 500, 360, 0, t);
      return e.hp - run(s, 30, (i) => ({ fire: i === 0 }), t).state.enemies[0]!.hp;
    };
    expect(graze(DEFAULT_TUNING)).toBe(3);
    expect(graze(plus)).toBeCloseTo(3.6);
    expect(DEFAULT_TUNING.boost).toBe(1);
  });
});
