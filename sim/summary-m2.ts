// Les compteurs du Milestone 2, moyennés sur les combats d'une ligne.
import { COUNTS } from './metrics-m2.ts';
import type { Count } from './metrics-m2.ts';
import type { Outcome } from './fight.ts';

export interface M2Stats {
  /** Par combat. */
  counts: Record<Count, number>;
  /** Combats, en %, qui atteignent la deuxième et la troisième phase. */
  stage2: number; stage3: number;
  /** Coups reçus par auteur, et coups fatals par auteur : totaux. */
  causes: Record<string, number>; fatal: Record<string, number>;
  maxCrowd: number; maxAttackers: number; calmCrowd: number;
  /** Combats, en %, avec au moins un frôlement, puis au moins un clou arraché. */
  grazed: number; healed: number;
  /** Entre deux blessures : médiane en secondes, et part (%) sous 2 s. */
  gapMedian: number; gapShort: number;
  /** Part (%) du temps du Prélat passée dans son dos, d'après les traces. */
  back: number;
}

export const summarizeM2 = (list: readonly Outcome[]): M2Stats => {
  const n = list.length || 1;
  const share = (test: (r: Outcome) => boolean): number => (100 * list.filter(test).length) / n;
  const counts = Object.fromEntries(COUNTS.map((k) => [k, list.reduce((a, r) => a + r.m2.counts[k], 0) / n])) as
    Record<Count, number>;
  const gaps = list.flatMap((r) => r.m2.gaps).sort((a, b) => a - b);
  const causes: Record<string, number> = {};
  const fatal: Record<string, number> = {};
  for (const r of list) {
    for (const [k, v] of Object.entries(r.m2.causes)) causes[k] = (causes[k] ?? 0) + v;
    if (r.m2.fatal) fatal[r.m2.fatal] = (fatal[r.m2.fatal] ?? 0) + 1;
  }
  return {
    counts, causes, fatal,
    stage2: share((r) => r.m2.stage >= 2),
    stage3: share((r) => r.m2.stage >= 3),
    maxCrowd: list.reduce((a, r) => Math.max(a, r.m2.maxCrowd), 0),
    maxAttackers: list.reduce((a, r) => Math.max(a, r.m2.maxAttackers), 0),
    calmCrowd: list.reduce((a, r) => Math.max(a, r.m2.calmCrowd), 0),
    grazed: share((r) => r.m2.counts.grazes > 0),
    healed: share((r) => r.m2.counts.heals > 0),
    back: (100 * list.reduce((a, r) => a + r.m2.backSteps, 0)) / Math.max(1, list.reduce((a, r) => a + r.m2.bossSteps, 0)),
    gapMedian: gaps.length ? gaps[gaps.length >> 1]! / 60 : 0,
    gapShort: gaps.length ? (100 * gaps.filter((g) => g < 120).length) / gaps.length : 0,
  };
};
