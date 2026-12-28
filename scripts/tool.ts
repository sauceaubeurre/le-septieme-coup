// Windows : depuis un terminal ouvert en « c:\ » (minuscule), Vitest se charge deux fois et aucun test
// ne tourne. On repart de « C:\ » avant de lancer l'outil.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const TOOLS: Record<string, string> = {
  vite: 'node_modules/vite/bin/vite.js',
  vitest: 'node_modules/vitest/vitest.mjs',
  playwright: 'node_modules/@playwright/test/cli.js',
};

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const [name = '', ...args] = process.argv.slice(2);
const script = TOOLS[name];
if (!script) throw new Error(`Outil inconnu : ${name}`);
const result = spawnSync(process.execPath, [join(cwd, script), ...args], { cwd, stdio: 'inherit' });
process.exit(result.status ?? 1);
