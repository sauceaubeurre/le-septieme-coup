// Deux places nouvelles : au contact pour la pelle seule, et dos au mur pour faire charger le Prélat dedans.
import { clamp, dist } from '../../src/core/index.ts';
import { sideOf } from '../../src/core/hit.ts';
import { nearest } from './choice.ts';
import type { Goal, Scene } from './move.ts';

const inside = ({ t }: Scene, x: number, y: number): Goal =>
  ({ x: clamp(x, 40, t.arena.width - 40), y: clamp(y, 40, t.arena.height - 40), dash: null });

/** Sur ce qui n'est pas protégé de face, ou dans le dos d'un bouclier, à un pas de pelle. */
export const melee = (sc: Scene): Goal => {
  const { s, t, live } = sc;
  const a = s.alma;
  const open = live.filter((e) => sideOf(e, a.x, a.y, t) !== 'front');
  const prey = nearest(s, open.length ? open : live)!;
  const reach = prey.radius + 30;
  if (prey.shielded && prey.open === 0) {
    return inside(sc, prey.x - Math.cos(prey.facing) * reach, prey.y - Math.sin(prey.facing) * reach);
  }
  const d = dist(a.x, a.y, prey.x, prey.y) || 1;
  return inside(sc, prey.x + ((a.x - prey.x) / d) * reach, prey.y + ((a.y - prey.y) / d) * reach);
};

/** Loin du Prélat, donc contre un bord : sa charge s'y brise et il reste sonné. */
export const wall = (sc: Scene, fallback: (sc: Scene) => Goal): Goal => {
  const { s, boss } = sc;
  if (!boss) return fallback(sc);
  const d = dist(boss.x, boss.y, s.alma.x, s.alma.y) || 1;
  return inside(sc, boss.x + ((s.alma.x - boss.x) / d) * 430, boss.y + ((s.alma.y - boss.y) / d) * 430);
};
