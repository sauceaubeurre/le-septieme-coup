// Répartit les tranches de combats sur des worker_threads ; le résultat ne dépend pas de leur nombre.
import { Worker } from 'node:worker_threads';
import type { Outcome } from './fight.ts';
import type { Row } from './rows.ts';
import type { Done, Job } from './worker.ts';

const CHUNK = 10;

export const runRows = async (rows: readonly Row[], fights: number, workers: number): Promise<Outcome[][]> => {
  const jobs: Job[] = [];
  for (let from = 1; from <= fights; from += CHUNK) {
    rows.forEach((row, index) => jobs.push({ index, row, from, to: Math.min(fights, from + CHUNK - 1) }));
  }
  const results: Outcome[][] = rows.map(() => []);
  const started = Date.now();
  let next = 0;
  let done = 0;
  let shown = 0;
  const serve = (): Promise<void> => new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url));
    const feed = (): void => {
      const job = jobs[next++];
      if (job) worker.postMessage(job);
      else void worker.terminate().then(() => resolve());
    };
    worker.on('message', (m: Done) => {
      results[m.index]!.push(...m.results);
      done++;
      const percent = Math.floor((100 * done) / jobs.length);
      if (percent >= shown + 10) {
        shown = percent;
        process.stderr.write(`${percent} % en ${((Date.now() - started) / 1000).toFixed(0)} s\n`);
      }
      feed();
    });
    worker.on('error', reject);
    feed();
  });
  await Promise.all(Array.from({ length: Math.min(workers, jobs.length) }, serve));
  for (const list of results) list.sort((a, b) => a.seed - b.seed);
  return results;
};
