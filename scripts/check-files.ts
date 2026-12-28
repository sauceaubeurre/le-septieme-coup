// Règles non négociables de CLAUDE.md, vérifiées sur tous les fichiers de code.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOTS = ['src', 'sim', 'tests', 'scripts'];
const CODE = /\.(ts|glsl|html|css)$/;
const MAX_LINES = 149;
const ANY = new RegExp(String.raw`(:\s*an` + String.raw`y\b|\bas an` + 'y\\b|<an' + 'y[,>]|\\ban' + 'y\\[\\])');
const IGNORE = new RegExp('@ts-(ign' + 'ore|expect-error|nocheck)');
const IMPURE = /Math\.random|\bDate\b|performance\.now|\bwindow\b|\bdocument\b|requestAnimationFrame/;
const OUTSIDE = /from\s+['"](\.\.\/)+(render|audio|app|content|shaders)\//;

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'shots' || name === 'results' ? [] : walk(path);
    return CODE.test(name) ? [path] : [];
  });

const files = ROOTS.flatMap(walk).concat(['index.html', 'vite.config.ts', 'playwright.config.ts'].filter((f) => {
  try { return statSync(f).isFile(); } catch { return false; }
}));

const errors: string[] = [];
let longest = { path: '', lines: 0 };
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n').length - (text.endsWith('\n') ? 1 : 0);
  const path = relative('.', file).split(sep).join('/');
  if (lines > longest.lines) longest = { path, lines };
  if (lines > MAX_LINES) errors.push(`${path} : ${lines} lignes (${MAX_LINES} au plus)`);
  if (path === 'scripts/check-files.ts') continue;
  if (ANY.test(text)) errors.push(`${path} : type any interdit`);
  if (IGNORE.test(text)) errors.push(`${path} : suppression d'erreur interdite`);
  if (path.startsWith('src/core/')) {
    if (IMPURE.test(text)) errors.push(`${path} : aléa, horloge ou DOM dans le moteur`);
    if (OUTSIDE.test(text)) errors.push(`${path} : le moteur n'importe rien des autres dossiers`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${files.length} fichiers, le plus long : ${longest.path} (${longest.lines} lignes)`);
