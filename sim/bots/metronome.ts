// Le témoin aveugle du dos : `back` pas dans son dos, puis dehors, sur un cycle de `cycle` pas, décalé de
// `offset`. Il ne lit que ce que l'écran montre : où est le Prélat, et où il regarde. Il vise, rappelle et
// s'écarte des annonces comme le profil de son niveau.
import { angleDiff, clamp } from '../../src/core/index.ts';
import type { Enemy } from '../../src/core/index.ts';
import type { Goal, Scene } from './move.ts';

export interface Metronome { back: number; cycle: number; offset: number }

/** 100 px de son centre, à 180° de son regard ; dehors, à 150 px et 90°, du côté le plus proche. */
export const metronome = ({ s, t, p }: Scene, boss: Enemy): Goal => {
  const m = p.metro!;
  const inBack = (s.clock + m.offset) % m.cycle < m.back;
  const rel = angleDiff(Math.atan2(s.alma.y - boss.y, s.alma.x - boss.x), boss.facing);
  const angle = boss.facing + (inBack ? Math.PI : (rel < 0 ? -1 : 1) * (Math.PI / 2));
  const r = inBack ? 100 : 150;
  return {
    x: clamp(boss.x + Math.cos(angle) * r, 16, t.arena.width - 16),
    y: clamp(boss.y + Math.sin(angle) * r, 16, t.arena.height - 16),
    dash: null,
  };
};
