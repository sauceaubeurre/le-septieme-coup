// CLAUDE.md : « tout coup dangereux s'annonce à l'écran au moins 400 ms à l'avance ».
import { describe, expect, it } from 'vitest';
import { createBot } from '../../sim/bots/index.ts';
import { profile } from '../../sim/bots/profiles.ts';
import { createGame, DEFAULT_TUNING as T, ms, step } from '../../src/core/index.ts';
import type { Attack, GameEvent } from '../../src/core/index.ts';

const seen = new Set<Attack>();
const short: string[] = [];
const early: string[] = [];
let zones = 0;

/** Huit combats du robot « correct » : assez pour voir les dix attaques. */
const watch = (seed: number): void => {
  let state = createGame(seed, T);
  const bot = createBot(profile('average'), seed, T);
  const announced = new Map<number, { step: number; steps: number }>();
  let events: GameEvent[] = [];
  while (state.status === 'play' && state.step < 24000) {
    const r = step(state, bot.act(state, events), T);
    for (const e of r.events) {
      if (e.type === 'telegraph') {
        seen.add(e.attack);
        announced.set(e.enemy, { step: r.state.step, steps: e.steps });
        if (e.steps < ms(400)) short.push(`${e.attack} ${e.steps} pas, graine ${seed}`);
      }
      if (e.type === 'strike') {
        const a = announced.get(e.enemy);
        // Le gel peut retarder un coup, jamais l'avancer.
        if (!a || r.state.step - a.step < a.steps) early.push(`${e.attack} pas ${r.state.step}, graine ${seed}`);
        announced.delete(e.enemy);
      }
    }
    for (const z of r.state.zones) {
      zones++;
      if (z.delay < ms(400)) short.push(`zone ${z.delay} pas, graine ${seed}`);
    }
    state = r.state;
    events = r.events;
  }
};

describe('les annonces', () => {
  it('au moins 400 ms avant chaque coup, et jamais un coup plus tôt qu’annoncé', () => {
    for (let seed = 1; seed <= 8; seed++) watch(seed);
    expect([...seen].sort()).toEqual(['burst', 'censer', 'charge', 'ember', 'rush', 'spin', 'sweep', 'thrust', 'toll', 'wave']);
    expect(zones).toBeGreaterThan(0);
    expect(short).toEqual([]);
    expect(early).toEqual([]);
  });
});
