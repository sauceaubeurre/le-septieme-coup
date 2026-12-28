// Un processus de calcul : reçoit une tranche de graines, rend les combats.
import { parentPort } from 'node:worker_threads';
import { profile } from './bots/profiles.ts';
import { fight } from './fight.ts';
import type { Outcome } from './fight.ts';
import { tuningOf } from './rows.ts';
import type { Row } from './rows.ts';

export interface Job { index: number; row: Row; from: number; to: number }
export interface Done { index: number; results: Outcome[] }

parentPort?.on('message', (job: Job) => {
  const p = { ...profile(job.row.bot), auto: job.row.auto };
  const t = tuningOf(job.row.variant);
  const results: Outcome[] = [];
  // Chaque coup reçu est contre-vérifié sur les lignes de base, sans règle retirée.
  for (let seed = job.from; seed <= job.to; seed++) results.push(fight(p, seed, t, job.row.group === 'base'));
  parentPort?.postMessage({ index: job.index, results } satisfies Done);
});
