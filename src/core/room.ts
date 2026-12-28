// Où un nouveau venu peut entrer : jamais sur Alma, et jamais au-delà du plafond de la foule.
import { clamp, dist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { GameState, Point } from './types.ts';

/** Places libres avant le plafond ; après le sifflet, la foule monte plus haut. */
export const room = (s: GameState, t: Tuning): number => {
  const w = t.waves;
  const hurried = t.rules.whistle && s.clock >= w.whistleAt;
  // Une place reste au Prélat tant qu'il n'est pas arrivé.
  const reserved = s.clock < w.bossAt ? 1 : 0;
  return (hurried ? w.whistleCap : w.cap) - reserved - s.enemies.filter((e) => e.hp > 0).length;
};

/** Le point demandé, gardé dans l'arène et repoussé à 200 px d'Alma s'il en est trop près. */
export const away = (s: GameState, t: Tuning, wantX: number, wantY: number): Point => {
  const x = clamp(wantX, 30, t.arena.width - 30);
  const y = clamp(wantY, 30, t.arena.height - 30);
  const d = dist(s.alma.x, s.alma.y, x, y);
  const min = t.waves.clear;
  if (d >= min) return { x, y };
  // Au-delà d'Alma, ou de l'autre côté si le bord la ramènerait trop près.
  const ux = d > 0 ? (x - s.alma.x) / d : 1;
  const uy = d > 0 ? (y - s.alma.y) / d : 0;
  for (const side of [1, -1]) {
    const px = clamp(s.alma.x + side * ux * min, 30, t.arena.width - 30);
    const py = clamp(s.alma.y + side * uy * min, 30, t.arena.height - 30);
    if (dist(s.alma.x, s.alma.y, px, py) >= min - 1) return { x: px, y: py };
  }
  return { x: s.alma.x < t.arena.width / 2 ? t.arena.width - 30 : 30, y };
};
