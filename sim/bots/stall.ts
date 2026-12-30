// « Ruer pour le ralentir » : sous un balayage, une ruée partie avant que le moteur se recale (t.recheck) le
// fait attendre. Ce robot rue au dernier pas utile, en restant devant lui, puis sort à pied comme le robot de
// même niveau. La ruée d'abus anticipe : ni réaction ni annonce ratée ne l'arrêtent.
import { clamp, dist, TAU, threatens } from '../../src/core/index.ts';
import type { GameState, Tuning } from '../../src/core/index.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

/** La direction de la ruée à lancer ce pas-ci, ou null. */
export const stall = (s: GameState, t: Tuning, p: Profile, m: Memory): [number, number] | null => {
  if (!p.stall && !p.stallSeen) return null;
  const boss = s.enemies.find((e) => e.kind === 'prelate' && e.hp > 0);
  if (!boss || boss.phase !== 'tele' || (boss.attack !== 'sweep' && boss.attack !== 'burst')) return null;
  const a = s.alma;
  // Le témoin « vu » n'agit qu'après son délai, et jamais sur une annonce qui lui a échappé.
  if (p.stallSeen && m.missed.has(boss.id)) return null;
  if (boss.time !== (p.stallSeen ? p.reaction : t.recheck - 1) || a.dash > 0 || a.dashCooldown > 1) return null;
  if (!threatens(boss, a.x, a.y, 0, t)) return null;
  // La pose qui reste devant lui et le plus près de lui : c'est elle qui le fait attendre le plus.
  let best: [number, number] | null = null;
  let deepest = 0;
  for (let i = 0; i < 16; i++) {
    const dir: [number, number] = [Math.cos((i * TAU) / 16), Math.sin((i * TAU) / 16)];
    const x = clamp(a.x + dir[0] * t.alma.dashLength, t.alma.margin, t.arena.width - t.alma.margin);
    const y = clamp(a.y + dir[1] * t.alma.dashLength, t.alma.margin, t.arena.height - t.alma.margin);
    const depth = t.boss.sweepRange + t.alma.radius - dist(x, y, boss.x, boss.y);
    if (depth > deepest && threatens(boss, x, y, 0, t)) [best, deepest] = [dir, depth];
  }
  return best;
};
