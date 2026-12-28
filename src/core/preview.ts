// L'aperçu : ce qui se passerait si l'on rappelait maintenant et que personne ne bougeait.
import type { Heat } from './events.ts';
import { returnStep } from './flight.ts';
import { testReturn } from './hit.ts';
import type { HitInfo } from './hit.ts';
import type { Tuning } from './tuning.ts';
import type { Ball, GameState } from './types.ts';

export interface PreviewHit extends HitInfo { enemy: number }
export interface Thread { ball: number; x: number; y: number; cold: boolean; heat: Heat; hits: PreviewHit[] }
export interface Preview { threads: Thread[]; notches: Record<number, number>; targetX: number; targetY: number }

const trace = (s: GameState, b: Ball, t: Tuning): PreviewHit[] => {
  const seen = new Set<number>();
  const hits: PreviewHit[] = [];
  const ball: Ball = { ...b };
  for (let i = 0; i < 200; i++) {
    const seg = returnStep(ball, s.alma, t);
    for (const e of s.enemies) {
      if (e.hp <= 0 || seen.has(e.id)) continue;
      const hit = testReturn(ball, e, seg, s.alma, t);
      if (!hit) continue;
      seen.add(e.id);
      hits.push({ ...hit, enemy: e.id });
    }
    ball.x = seg.toX;
    ball.y = seg.toY;
    if (seg.arrived) break;
  }
  return hits;
};

export const previewRecall = (s: GameState, t: Tuning): Preview => {
  const threads: Thread[] = [];
  const notches: Record<number, number> = {};
  for (const b of s.balls.filter((x) => x.state === 'planted').sort((p, q) => p.order - q.order)) {
    const hits = trace(s, b, t);
    for (const h of hits) if (h.notch) notches[h.enemy] = (notches[h.enemy] ?? 0) + 1;
    const heat: Heat = !b.red ? 'cold' : hits.some((h) => h.heat === 'white') ? 'white' : 'red';
    threads.push({ ball: b.id, x: b.x, y: b.y, cold: !b.red, heat, hits });
  }
  return { threads, notches, targetX: s.alma.x, targetY: s.alma.y };
};
