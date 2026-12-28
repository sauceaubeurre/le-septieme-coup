// Copie de travail : `step` ne modifie jamais l'état reçu.
import type { GameState } from './types.ts';

export const cloneState = (s: GameState): GameState => ({
  ...s,
  alma: { ...s.alma },
  balls: s.balls.map((b) => ({ ...b, hit: b.hit.slice() })),
  enemies: s.enemies.map((e) => ({ ...e })),
  salvo: s.salvo ? { ...s.salvo, balls: s.salvo.balls.slice() } : null,
  zones: s.zones.map((z) => ({ ...z })),
  rings: s.rings.map((r) => ({ ...r })),
});
