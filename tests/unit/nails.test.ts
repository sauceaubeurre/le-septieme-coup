// GDD § 4, « Frôler » : la ruée partie dans les 150 ms qui précèdent un coup qui aurait touché.
// Trois frôlements arrachent un clou.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, BASE_CARDS } from '../../src/core/index.ts';
import type { Card, GameState } from '../../src/core/index.ts';
import { MAX_EFFECTS, runCards } from '../../src/core/effects/run.ts';
import { count, emptyGame, run } from './helpers.ts';

/** Un encensoir qui tombe sur Alma dans `steps` pas. */
const censer = (s: GameState, steps: number): void => {
  s.zones.push({ x: s.alma.x, y: s.alma.y, r: T.boss.censer.radius, time: 0, delay: steps, hold: 0 });
};
/** Une ruée vers la droite au pas `at`, l'encensoir tombant au pas `fall`. */
const dodge = (s: GameState, at: number, fall = 20) => {
  censer(s, fall);
  return run(s, fall + 12, (i) => ({ dash: i === at, moveX: i === at ? 1 : 0 }));
};

describe('le frôlement', () => {
  it('une ruée juste avant le coup frôle ; trop tôt, non', () => {
    const late = dodge(emptyGame(), 14);
    expect([count(late.events, 'nearMiss'), count(late.events, 'hurt')]).toEqual([1, 0]);
    expect(count(dodge(emptyGame(), 4).events, 'nearMiss')).toBe(0);
  });
  it('une ruée trop tard, ou juste après un coup reçu, ne frôle pas', () => {
    expect(count(dodge(emptyGame(), 21).events, 'nearMiss')).toBe(0);
    const s = emptyGame();
    s.alma.hurtInvuln = 60;
    expect(count(dodge(s, 14).events, 'nearMiss')).toBe(0);
  });
  it('le troisième arrache un clou ; un cercueil sans clou ne se charge pas', () => {
    let s = emptyGame();
    s.alma.hp = 3;
    let heals = 0;
    for (let k = 0; k < 3; k++) {
      s.alma.x = 240;
      s.alma.dashCooldown = 0;
      const r = dodge(s, 14);
      heals += count(r.events, 'heal');
      s = r.state;
    }
    expect([s.alma.hp, heals]).toEqual([4, 1]);
    const full = dodge(emptyGame(), 14);
    expect(count(full.events, 'loosen')).toBe(0);
  });
  it('deux clous au plus par combat', () => {
    const s = emptyGame();
    s.alma.hp = 1;
    for (let i = 0; i < 12; i++) {
      s.alma.brushed = true;
      runCards(s, T, [], 'nearMiss');
    }
    expect(s.alma.hp).toBe(3);
  });
  it('les cartes s’enchaînent au plus 64 fois par pas, et le journal le dit', () => {
    const many: Card[] = Array.from({ length: 70 }, (_, i) => ({ ...BASE_CARDS[1]!, id: `n${i}` }));
    const t = { ...T, cards: many };
    const s = emptyGame(t);
    const ev: { type: string }[] = [];
    runCards(s, t, ev as never, 'nearMiss');
    expect(s.effects).toBe(MAX_EFFECTS);
    expect(ev.at(-1)).toEqual({ type: 'overflow' });
  });
});
