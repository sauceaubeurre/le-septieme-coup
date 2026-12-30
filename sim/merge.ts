// Réunit les tranches d'une mesure : `node sim/merge.ts final 16` lit stats-final-1.json … stats-final-16.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { reportM2 } from './report-m2.ts';
import type { Stats } from './summary.ts';

const [name = '', count = '0'] = process.argv.slice(2);
const dir = fileURLToPath(new URL('./results/', import.meta.url));
const stats = Array.from({ length: Number(count) }, (_, i) =>
  JSON.parse(readFileSync(`${dir}stats-${name}-${i + 1}.json`, 'utf8')) as Stats[]).flat();
if (!stats.length) throw new Error('Usage : node sim/merge.ts <nom> <nombre de tranches>');
const fights = 2000;
writeFileSync(`${dir}report-${name}.md`, `# Simulateur : ${fights} combats par ligne, graines 1 à ${fights}\n\n${reportM2(stats)}\n`);
writeFileSync(`${dir}stats-${name}.json`, JSON.stringify(stats, null, 1));
console.log(`${stats.length} lignes réunies dans sim/results/report-${name}.md`);
