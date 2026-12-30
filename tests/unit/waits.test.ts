// Les coups qui attendent : jamais plus d'une seconde par annonce, et le son compte jusqu'à l'impact réel.
import { describe, expect, it } from 'vitest';
import { createWarnings } from '../../src/audio/warnings.ts';
import { fallStep } from '../../src/render/world/falls.ts';
import { MAX_WAIT } from '../../src/core/foes/cycle.ts';
import { createGame, DEFAULT_TUNING as T, step } from '../../src/core/index.ts';
import { createBot } from '../../sim/bots/index.ts';
import { profile } from '../../sim/bots/profiles.ts';
import { fight } from '../../sim/fight.ts';

describe('les annonces qui attendent', () => {
  it('jamais plus d’une seconde ajoutée, et le coup part quand le son le dit', () => {
    let waits = 0;
    let strikes = 0;
    for (let seed = 1; seed <= 40; seed++) {
      let s = createGame(seed, T);
      const bot = createBot(profile(seed % 2 ? 'novice' : 'average'), seed, T);
      const warnings = createWarnings();
      const announced = new Map<number, number>();
      let events = [] as ReturnType<typeof step>['events'];
      while (s.status === 'play' && s.step < 60 * 200) {
        const r = step(s, bot.act(s, events), T);
        s = r.state;
        events = r.events;
        for (const e of events) {
          if (e.type === 'telegraph' && e.attack !== 'toll') {
            warnings.announce(e.enemy, e.attack, e.steps, s.clock, 0);
            announced.set(e.enemy, e.steps);
          } else if (e.type === 'wait') {
            waits++;
            warnings.wait(e.enemy, e.steps, s.clock);
            expect(s.enemies.find((x) => x.id === e.enemy)!.duration - announced.get(e.enemy)!).toBeLessThanOrEqual(MAX_WAIT);
          } else if (e.type === 'strike' && e.attack !== 'toll') {
            strikes++;
            // L'onde part un pas avant la fin annoncée : un pas d'écart toléré.
            expect(Math.abs(warnings.due(e.enemy)! - s.clock)).toBeLessThanOrEqual(1);
          }
        }
      }
    }
    expect(waits).toBeGreaterThan(0);
    expect(strikes).toBeGreaterThan(500);
  }, 120_000);
  it('quand l’onde la prendra où qu’elle aille, la ruée du duelliste ne passe pas devant (graine 1023)', () => {
    expect(fight(profile('panic'), 1023, T, true).fairness!.levels.reactive).toBe(fight(profile('panic'), 1023, T, true).fairness!.hits);
  }, 120_000);
  it('la chute d’un encensoir avance toujours et arrive à 1 avec l’impact, attente comprise', () => {
    let shown = 0;
    let remaining = 42;
    for (let k = 0; remaining > 0; k++) {
      if (k === 20) remaining += 30;
      remaining--;
      const next = fallStep(shown, 1, remaining);
      expect(next).toBeGreaterThanOrEqual(shown);
      shown = next;
    }
    expect(shown).toBeCloseTo(1);
  });
});
