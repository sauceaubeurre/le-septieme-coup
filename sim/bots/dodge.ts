// S'écarter des coups annoncés et des braises : ce que le robot voit, puis la sortie qu'il choisit.
import { angleDiff, dist, TAU, threatens } from '../../src/core/index.ts';
import type { GameState, Tuning } from '../../src/core/index.ts';
import { sidestep } from './burst.ts';
import { emberThreats } from './embers.ts';
import type { Threat } from './embers.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

const perceive = (s: GameState, t: Tuning, p: Profile, m: Memory): Threat[] => {
  const seen: Threat[] = emberThreats(s, t, p, m);
  for (const e of s.enemies) {
    if (e.hp <= 0 || m.missed.has(e.id)) continue;
    if (e.phase !== 'act' && !(e.phase === 'tele' && e.time >= p.reaction)) continue;
    seen.push({ steps: e.phase === 'act' ? 0 : e.duration - e.time, covers: (x, y, k) => threatens(e, x, y, k, t) });
  }
  if (m.censerMissed) return seen;
  for (const z of s.zones) {
    if (z.time < p.reaction) continue;
    seen.push({ steps: z.delay - z.time + z.hold, covers: (x, y, k) => dist(x, y, z.x, z.y) <= z.r + t.alma.radius + k });
  }
  return seen;
};

export interface Escape { move: [number, number]; dash: [number, number] | null }

export const dodge = (s: GameState, t: Tuning, p: Profile, m: Memory, wanted: [number, number]): Escape => {
  const a = s.alma;
  // Sous la gerbe, la place voulue cède à un pas de côté ; les menaces gardent le dernier mot.
  const move = sidestep(s, t, p, m) ?? wanted;
  const { width, height } = t.arena;
  const out: Escape = { move, dash: null };
  const seen = perceive(s, t, p, m);
  let steps = Infinity;
  for (const threat of seen) if (threat.covers(a.x, a.y, 8)) steps = Math.min(steps, threat.steps);
  if (steps < Infinity) {
    const goal = Math.atan2(move[1], move[0]);
    const inside = (x: number, y: number): boolean => x > 20 && x < width - 20 && y > 20 && y < height - 20;
    const free = (x: number, y: number): boolean => !seen.some((threat) => threat.covers(x, y, 6));
    let walk: [number, number] | null = null;
    let jump: [number, number] | null = null;
    let walkScore = -1e9;
    let jumpScore = -1e9;
    for (let i = 0; i < 16; i++) {
      const angle = (i * TAU) / 16;
      const dir: [number, number] = [Math.cos(angle), Math.sin(angle)];
      const reach = t.alma.speed * Math.max(1, steps);
      const wx = a.x + dir[0] * reach;
      const wy = a.y + dir[1] * reach;
      const dx = a.x + dir[0] * t.alma.dashLength;
      const dy = a.y + dir[1] * t.alma.dashLength;
      const liking = Math.cos(angleDiff(angle, goal));
      if (inside(wx, wy) && free(wx, wy) && liking > walkScore) { walkScore = liking; walk = dir; }
      if (!inside(dx, dy)) continue;
      const score = liking - (free(dx, dy) ? 0 : 5);
      if (score > jumpScore) { jumpScore = score; jump = dir; }
    }
    // Marcher quand cela suffit ; la ruée seulement au dernier moment. Le frôleur, lui, rue dès qu'il le peut.
    if (walk) out.move = walk;
    else if (steps <= 10 && jump) out.dash = jump;
    if (p.grazer && steps <= 8 && jump) out.dash = jump;
  }
  // L'onde de cloche se traverse d'une ruée, vers son centre.
  for (const g of s.rings) {
    const d = dist(a.x, a.y, g.x, g.y);
    const gap = d - g.r;
    if (gap > 0 && gap < t.boss.ring.half + t.alma.radius + t.boss.ring.speed * 5) {
      out.dash = [(g.x - a.x) / (d || 1), (g.y - a.y) / (d || 1)];
    }
  }
  return out;
};
