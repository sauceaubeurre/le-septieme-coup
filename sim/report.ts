// Le rapport, en Markdown.
import { profile } from './bots/profiles.ts';
import { criteria } from './criteria.ts';
import { REFERENCE } from './reference.ts';
import { VARIANTS } from './rows.ts';
import { find } from './summary.ts';
import type { Stats } from './summary.ts';

const n = (v: number | null | undefined, digits = 1): string =>
  v === null || v === undefined ? '-' : v.toFixed(digits).replace('.', ',');
const table = (head: string[], rows: string[][]): string =>
  [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');
const label = (s: Stats): string => profile(s.row.bot).label;

const HEAD = ['Robot', 'Victoires %', 'Durée (victoire) s', '7e par combat', 'Coups reçus/min', 'Rouge %',
  'Dégâts/s au Prélat', 'Hors temps %', 'Durée (tous) s'];
const cells = (s: Stats): string[] => [label(s), n(s.wins), n(s.medianWin, 0), n(s.sevens), n(s.hitsPerMinute),
  n(s.red, 0), n(s.bossDps), n(s.timeouts), n(s.medianAll, 0)];

const main = (all: readonly Stats[]): string => {
  const rows = all.filter((s) => s.row.group === 'base')
    .map((s) => [...cells(s), `${n(REFERENCE[s.row.bot]?.wins)} / ${n(REFERENCE[s.row.bot]?.seconds, 0)}`]);
  return rows.length ? `## Les quatorze façons de jouer\n\n${table([...HEAD, 'GDD § 2 (% / s)'], rows)}` : '';
};

const exploits = (all: readonly Stats[]): string => {
  const rows = all.filter((s) => s.row.group === 'exploit');
  if (!rows.length) return '';
  const reference = ['novice', 'average'].flatMap((b) => find(all, b) ?? []);
  return `## S'abriter dans le Prélat, à graines égales\n\n${table(HEAD, [...reference, ...rows].map(cells))}`;
};

const ablations = (all: readonly Stats[]): string => {
  const bots = [...new Set(all.filter((s) => s.row.group === 'ablation').map((s) => s.row.bot))];
  if (!bots.length) return '';
  const rows = bots.map((bot) => [profile(bot).label, n(find(all, bot)?.wins),
    ...VARIANTS.map((v) => {
      const s = find(all, bot, v.id);
      return s ? `${n(s.wins)} (${n(s.medianWin, 0)} s)` : '-';
    })]);
  return `## Règles retirées une par une : victoires en % (durée d'une victoire)\n\n${
    table(['Robot', 'Toutes les règles', ...VARIANTS.map((v) => v.label)], rows)}`;
};

const auto = (all: readonly Stats[]): string => {
  const rows = all.filter((s) => s.row.auto).flatMap((s) => {
    const manual = find(all, s.row.bot);
    return [...(manual ? [['rappel manuel', ...cells(manual)]] : []), ['recharge automatique', ...cells(s)]];
  });
  return rows.length ? `## Recharge automatique contre rappel, à graines égales\n\n${table(['Règle', ...HEAD], rows)}` : '';
};

const fairness = (all: readonly Stats[]): string => {
  const checked = all.filter((s) => s.fairness);
  if (!checked.length) return '';
  const rows = checked.map((s) => {
    const f = s.fairness!;
    return [label(s), String(f.hits), ...(['reactive', 'instant', 'early', 'none', 'unknown'] as const).map((k) => String(f.levels[k]))];
  });
  const examples = checked.flatMap((s) => s.fairness!.examples.filter((e) => e.level !== 'reactive').slice(0, 2)
    .map((e) => `- ${s.row.bot}, graine ${e.seed}, pas ${e.step} : ${e.cause}, ${e.level}`));
  const causes: Record<string, number> = {};
  for (const s of checked) for (const [k, v] of Object.entries(s.fairness!.causes)) causes[k] = (causes[k] ?? 0) + v;
  const noDash = checked.reduce((a, s) => a + s.fairness!.noDash, 0);
  const total = Object.values(causes).reduce((a, b) => a + b, 0);
  const who = Object.entries(causes).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ');
  const why = total ? `Non évitables à 300 ms : ${total} (${who}), dont ${noDash} avec la ruée indisponible.` : '';
  return `## Coups reçus, rejoués un par un\n\n${table(['Robot', 'Coups', 'Évitable à 300 ms', 'À l’annonce même',
    'En s’y prenant avant', 'Aucune sortie trouvée', 'Auteur inconnu'], rows)}\n\n${why}\n\n${examples.join('\n')}`;
};

export const report = (all: readonly Stats[], fights: number): string => {
  const rows = criteria(all).map((c) => [c.name, c.threshold, c.result, c.met ? 'oui' : 'NON']);
  return [`# Simulateur : ${fights} combats par ligne, graines 1 à ${fights}`,
    rows.length ? `## Critères de la ROADMAP\n\n${table(['Critère', 'Seuil', 'Résultat', 'Tenu'], rows)}` : '',
    main(all), exploits(all), ablations(all), auto(all), fairness(all)].filter(Boolean).join('\n\n');
};
