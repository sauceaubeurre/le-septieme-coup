// `npm run sim` : --fights=2000 --only=base,ablation,auto,exploit --bots=average,expert --workers=16
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { runRows } from './pool.ts';
import { report } from './report.ts';
import { buildRows } from './rows.ts';
import type { Group } from './rows.ts';
import { summarize } from './summary.ts';

const args = new Map(process.argv.slice(2).map((a) => {
  const [key, value] = a.replace(/^--/, '').split('=');
  return [key!, value ?? 'true'] as const;
}));
const fights = Number(args.get('fights') ?? 2000);
const workers = Math.min(16, Number(args.get('workers') ?? availableParallelism()));
const groups = (args.get('only') ?? 'base,ablation,auto,exploit').split(',') as Group[];
const rows = buildRows(groups, args.get('bots')?.split(','));

if (!Number.isInteger(fights) || fights < 1 || !rows.length) {
  console.error('Usage : node sim/run.ts [--fights=2000] [--only=base,ablation,auto,exploit] [--bots=…] [--workers=16]');
  process.exit(1);
}

const started = Date.now();
process.stderr.write(`${rows.length} lignes × ${fights} combats sur ${workers} processus\n`);
const results = await runRows(rows, fights, workers);
const stats = rows.map((row, i) => summarize(row, results[i]!));
const text = report(stats, fights);

const dir = fileURLToPath(new URL('./results/', import.meta.url));
mkdirSync(dir, { recursive: true });
const name = `${groups.join('+')}-${fights}${args.has('bots') ? '-partiel' : ''}`;
writeFileSync(`${dir}report-${name}.md`, `${text}\n`);
writeFileSync(`${dir}stats-${name}.json`, JSON.stringify(stats, null, 1));
console.log(text);
console.log(`\n${((Date.now() - started) / 1000).toFixed(0)} s. Écrit dans sim/results/report-${name}.md`);
