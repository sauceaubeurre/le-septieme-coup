// Mise en forme des tableaux Markdown.
import { profile } from './bots/profiles.ts';
import type { Stats } from './summary.ts';

export const n = (v: number | null | undefined, digits = 1): string =>
  v === null || v === undefined || Number.isNaN(v) ? '-' : v.toFixed(digits).replace('.', ',');
export const table = (head: string[], rows: string[][]): string =>
  [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');
export const label = (s: Stats): string => profile(s.row.bot).label;
