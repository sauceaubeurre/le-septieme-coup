// Entre le Prélat et un mur, Alma ne sort pas tout droit : elle longe le bord, et l'élan de la volte en tient compte.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING as T, NO_INPUT, step } from '../../src/core/index.ts';
import type { GameState } from '../../src/core/index.ts';
import { count, emptyGame, statue } from './helpers.ts';

/** Prélat en `boss`, Alma en `alma` dans son dos, ruée indisponible : la volte s'annonce au premier pas. */
const corner = (boss: [number, number], alma: [number, number]): GameState => {
  const s = emptyGame();
  Object.assign(s.alma, { x: alma[0], y: alma[1], dashCooldown: 600 });
  const e = statue(s, 'prelate', boss[0], boss[1], Math.atan2(boss[1] - alma[1], boss[0] - alma[0]));
  Object.assign(e, { stun: 0, behind: 1000 });
  return s;
};

/** Vrai si une marche droite, prise 300 ms après l'annonce dans l'une des 360 directions, évite la volte. */
const escapes = (start: GameState): boolean => Array.from({ length: 360 }, (_, deg) => deg).some((deg) => {
  let s = start;
  let hurts = 0;
  const way = { moveX: Math.cos((deg * Math.PI) / 180), moveY: Math.sin((deg * Math.PI) / 180) };
  for (let i = 0; i < 90; i++) {
    s.enemies = s.enemies.slice(0, 1);
    const r = step(s, i < T.boss.spinReaction ? NO_INPUT : { ...NO_INPUT, ...way }, T);
    hurts += count(r.events, 'hurt');
    s = r.state;
  }
  return hurts === 0;
});

describe('volte près d’un bord, sans ruée', () => {
  it('au milieu de l’arène, on en sort toujours en marchant', () => {
    expect(escapes(corner([640, 360], [604, 360]))).toBe(true);
  });
  it('entre lui et le mur de côté (Prélat à 50 px, Alma à 14), il reste une sortie', () => {
    expect(escapes(corner([50, 360], [14, 360]))).toBe(true);
  });
  it('dans le coin, il reste une sortie', () => {
    expect(escapes(corner([50, 50], [14, 14]))).toBe(true);
  });
});
