// La niche : un point d'où aucune attaque du Prélat ne porterait. Trouvée à la revalidation du Milestone 1,
// quand la volte épargnait le centre : un robot collé au Prélat y gagnait 99,7 % des combats.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import { announcePrelate } from '../../src/core/foes/prelate-attacks.ts';
import { count, emptyGame, run, statue } from './helpers.ts';

/** Alma à `d` px dans le dos du Prélat : les coups reçus d'une attaque, de l'annonce à la fin de l'onde. */
const taken = (attack: 'sweep' | 'spin' | 'wave', d: number): number => {
  const s = emptyGame();
  Object.assign(s.alma, { x: 640 - d, y: 360 });
  const boss = statue(s, 'prelate', 640, 360, 0);
  // `behind` très négatif : il n'enchaîne pas de volte pendant la mesure.
  Object.assign(boss, { stun: 0, phase: 'tele', attack, time: 0, duration: T.boss.tele[attack], rest: 1e9, behind: -1e9 });
  return count(run(s, 130).events, 'hurt');
};

describe('se coller au Prélat', () => {
  it('loin de son corps, la volte et l’onde touchent, le balayage épargne son dos', () => {
    expect([taken('spin', 120), taken('wave', 120), taken('sweep', 120)]).toEqual([1, 1, 0]);
  });
  it('de si près, il n’a que ces trois attaques', () => {
    const chosen = new Set<string>();
    for (let seed = 0; seed < 300; seed++) {
      const s = emptyGame();
      s.rng = seed * 7919 + 1;
      const boss = statue(s, 'prelate', 640, 360, 0);
      boss.behind = seed % 3 === 0 ? 1000 : 0;
      announcePrelate(s, boss, 20, T, []);
      chosen.add(boss.attack);
    }
    expect([...chosen].sort()).toEqual(['spin', 'sweep', 'wave']);
  });
  it('à 20 px dans son dos, au moins une des trois atteint Alma', () => {
    expect(taken('spin', 20) + taken('wave', 20) + taken('sweep', 20)).toBeGreaterThan(0);
  });
});

/** Le Prélat seul et libre de ses choix, Alma tenue à `d` px et `deg` degrés de son regard : coups reçus. */
const held = (d: number, deg: number, steps: number, t = T, by?: readonly string[]): number => {
  let s = emptyGame(t);
  const boss = statue(s, 'prelate', 640, 360, 0, t);
  boss.stun = 0;
  let hurts = 0;
  for (let i = 0; i < steps; i++) {
    s.enemies = s.enemies.filter((e) => e.id === boss.id);
    const b = s.enemies[0]!;
    const a = b.facing + (deg * Math.PI) / 180;
    Object.assign(s.alma, { x: b.x + Math.cos(a) * d, y: b.y + Math.sin(a) * d, hp: t.alma.hp });
    const r = step(s, NO_INPUT, t);
    const now = r.state.enemies.find((e) => e.id === boss.id)!;
    if (!by || (now.phase === 'act' && by.includes(now.attack))) hurts += count(r.events, 'hurt');
    s = r.state;
  }
  return hurts;
};

// Fermé à la revalidation : le balayage couvrait 90° de chaque côté quand la volte n'arme qu'au-delà de 120°.
// Entre les deux, aucune des deux attaques ne portait, à aucune distance : « débutant » passait de 3,5 à 65 %
// de victoires en tenant ce flanc. Le balayage couvre maintenant 120° de chaque côté.
// Fermé à la revalidation : un seul pas hors du dos remettait à zéro les 72 pas de la volte, et l'onde naît
// trop loin pour toucher. Sous l'armure, le compte ne repart plus.
describe('collé au Prélat, en sortant de son dos à temps', () => {
  it('à 18 px, sorti un instant avant 1,2 s et revenu pour le balayage, il finit par atteindre Alma (60 s)', () => {
    let s = emptyGame();
    const boss = statue(s, 'prelate', 640, 360, 0);
    boss.stun = 0;
    let hurts = 0;
    for (let i = 0; i < 3600; i++) {
      s.enemies = s.enemies.filter((e) => e.id === boss.id);
      const b = s.enemies[0]!;
      const striking = b.attack === 'sweep' && (b.phase === 'act' || (b.phase === 'tele' && b.time > b.duration - 14));
      const a = b.facing + ((b.behind > 30 && !striking ? 75 : 150) * Math.PI) / 180;
      Object.assign(s.alma, { x: b.x + Math.cos(a) * 18, y: b.y + Math.sin(a) * 18, hp: T.alma.hp });
      const r = step(s, NO_INPUT, T);
      hurts += count(r.events, 'hurt');
      s = r.state;
    }
    expect(hurts).toBeGreaterThan(0);
  });
});

// Arbitrage du PDG au Milestone 2 : sortir de son dos n'efface plus le compte, il redescend. La volte, elle, le vide.
describe('le compte du dos', () => {
  const behindAfter = (inside: number, outside: number): number => {
    let s = emptyGame();
    const boss = statue(s, 'prelate', 640, 360, 0);
    boss.stun = 0;
    for (let i = 0; i < inside + outside; i++) {
      const b = s.enemies[0]!;
      const a = b.facing + (i < inside ? Math.PI : Math.PI / 4);
      Object.assign(b, { phase: 'walk', rest: 1e9 });
      Object.assign(s.alma, { x: b.x + Math.cos(a) * 130, y: b.y + Math.sin(a) * 130 });
      s = step(s, NO_INPUT, T).state;
      s.enemies[0]!.facing = 0;
    }
    return s.enemies[0]!.behind;
  };
  it('monte d’un par pas dans le dos, et redescend de 0,15 par pas dehors', () => {
    expect(behindAfter(66, 0)).toBe(66);
    expect(behindAfter(66, 24)).toBeCloseTo(66 - 24 * 0.15);
  });
  it('après la volte, on repart de zéro', () => {
    let s = emptyGame();
    const boss = statue(s, 'prelate', 640, 360, 0);
    Object.assign(boss, { stun: 0, phase: 'tele', attack: 'spin', time: 0, duration: 36, behind: 300 });
    Object.assign(s.alma, { x: 100, y: 100 });
    s = run(s, 36).state;
    expect(s.enemies[0]).toMatchObject({ phase: 'act', behind: 0 });
  });
});

describe('tenir le flanc du Prélat', () => {
  it('au même endroit dans le dos, la volte finit par tomber', () => {
    expect(held(18, 180, 3600)).toBeGreaterThan(0);
  });
  it('à 18 px et 105° de son regard, il finit par atteindre Alma (60 s)', () => {
    expect(held(18, 105, 3600)).toBeGreaterThan(0);
  });
  it('à 130 px et 105° de son regard, balayage ou volte finit par l’atteindre (60 s)', () => {
    expect(held(130, 105, 3600, T, ['sweep', 'spin'])).toBeGreaterThan(0);
  });
  it('aucun angle n’échappe aux deux : tous les 5 degrés, à 130 px', () => {
    for (let deg = 0; deg <= 180; deg += 5) {
      expect(held(130, deg, 3600, T, ['sweep', 'spin']), `${deg}°`).toBeGreaterThan(0);
    }
  });
});
