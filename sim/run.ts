// `npm run sim` : --fights=2000 --only=ladder,lazy,m2… --bots=average,expert --variants=noShovel --workers=16 --name=x
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { runRows } from './pool.ts';
import { report } from './report.ts';
import { reportM2 } from './report-m2.ts';
import { buildRows } from './rows.ts';
import type { Group } from './rows.ts';
import { summarize } from './summary.ts';

const args = new Map(process.argv.slice(2).map((a) => {
  const [key, value] = a.replace(/^--/, '').split('=');
  return [key!, value ?? 'true'] as const;
}));
const fights = Number(args.get('fights') ?? 2000);
const workers = Math.min(16, Number(args.get('workers') ?? availableParallelism()));
const groups = (args.get('only') ?? 'ladder,lazy,tricks,know,exploit,m2').split(',') as Group[];
const all = buildRows(groups, args.get('bots')?.split(','), args.get('variants')?.split(','));
// `--part=2/16` : la deuxième de seize tranches, pour une mesure trop longue ou trop lourde d'un bloc.
const [part = 1, parts = 1] = (args.get('part') ?? '1/1').split('/').map(Number);
const rows = all.slice(Math.floor(((part - 1) * all.length) / parts), Math.floor((part * all.length) / parts));

if (!Number.isInteger(fights) || fights < 1 || !rows.length) {
  console.error('Usage : node sim/run.ts [--fights=2000] [--only=base,ladder,lazy,…] [--bots=…] [--variants=…] [--workers=16] [--part=i/n]');
  process.exit(1);
}

const started = Date.now();
process.stderr.write(`${rows.length} lignes × ${fights} combats sur ${workers} processus\n`);
const results = await runRows(rows, fights, workers);
const stats = rows.map((row, i) => summarize(row, results[i]!));
const old = stats.some((s) => ['base', 'ablation', 'auto'].includes(s.row.group));
const text = old ? report(stats, fights)
  : `# Simulateur : ${fights} combats par ligne, graines 1 à ${fights}\n\n${reportM2(stats)}`;

const dir = fileURLToPath(new URL('./results/', import.meta.url));
mkdirSync(dir, { recursive: true });
const name = args.get('name') ?? `${groups.join('+')}-${fights}${args.has('bots') ? '-partiel' : ''}`;
writeFileSync(`${dir}report-${name}.md`, `${text}\n`);
writeFileSync(`${dir}stats-${name}.json`, JSON.stringify(stats, null, 1));
console.log(text);
console.log(`\n${((Date.now() - started) / 1000).toFixed(0)} s. Écrit dans sim/results/report-${name}.md`);
