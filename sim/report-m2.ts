// Le rapport du Milestone 2, en Markdown.
import { profile } from './bots/profiles.ts';
import { criteriaM2 } from './criteria-m2.ts';
import { label, n, table } from './format.ts';
import { fairnessM2 } from './report-fairness.ts';
import type { Group } from './rows.ts';
import { variantOf } from './rows.ts';
import { find } from './summary.ts';
import type { Stats } from './summary.ts';

const HEAD = ['Robot', 'Victoires %', 'Sans dégât %', 'Morts %', 'Train parti %', 'Durée (victoire) s', 'Durée (tous) s', '7e', '7e/min', 'Coups/min', 'Dégâts/s Prélat',
  'Pelles', 'Braises renvoyées', 'Frôlements', 'Clous', 'Cloches', 'Relevés', 'Soins', 'Nuages', 'Plomb refroidi', 'Gerbes',
  'Gardes tués', 'Phase 2 %', 'Phase 3 %', 'Entre blessures (médiane s)', 'Sous 2 s %', 'Dans son dos %'];
const cells = (s: Stats): string[] => {
  const c = s.m2.counts;
  return [label(s), n(s.wins), n(s.clean), n(s.deaths), n(s.departures), n(s.medianWin, 0), n(s.medianAll, 0), n(s.sevens), n(s.sevensPerMinute, 2), n(s.hitsPerMinute), n(s.bossDps, 0),
    n(c.swings), n(c.reflects, 2), n(c.grazes), n(c.heals, 2), n(c.tolls), n(c.raised), n(c.mends, 2), n(c.clouds), n(c.chills),
    n(c.bursts), n(c.guardKills), n(s.m2.stage2, 0), n(s.m2.stage3, 0),
    n(s.m2.gapMedian, 1), n(s.m2.gapShort, 0), n(s.m2.back, 0)];
};

const TITLES: [Group, string][] = [
  ['ladder', 'L’échelle'], ['lazy', 'Les façons paresseuses'], ['tricks', 'Une habitude en plus de « correct »'],
  ['know', '« Correct » à qui manque une compétence'], ['exploit', 'Les failles : s’abriter dans le Prélat, le faire attendre'],
  ['metro', 'Le témoin aveugle du dos (métronome), décalages 0, 30 et 60'],
  ['stall', 'Faire attendre : au pas 17, après son délai, à cadence fixe'],
  ['blind', 'Le flanc : placement actif, puis routines aveugles'],
];

const lines = (all: readonly Stats[]): string[] => TITLES.flatMap(([group, title]) => {
  const rows = all.filter((s) => s.row.group === group);
  if (!rows.length) return [];
  const reference = group === 'ladder' || group === 'metro' || group === 'stall' || group === 'blind' ? [] : ['novice', 'average'].flatMap((b) => find(all, b) ?? []);
  return [`## ${title}\n\n${table(HEAD, [...reference, ...rows].map(cells))}`];
});

/** Victoires et durée d'un combat gagné, variante par variante, avec l'écart au jeu tel quel. */
const ablations = (all: readonly Stats[]): string => {
  const rows = all.filter((s) => s.row.group === 'm2' || s.row.group === 'fix');
  if (!rows.length) return '';
  const bots = [...new Set(rows.map((s) => s.row.bot))];
  const cell = (s: Stats | undefined, base: Stats | undefined): string => {
    if (!s) return '-';
    const delta = base ? s.wins - base.wins : NaN;
    const sign = delta > 0 ? '+' : '';
    return `${n(s.wins)} (${sign}${n(delta)}) ${n(s.medianWin, 0)} s, ${n(s.sevensPerMinute, 2)} 7e/min`;
  };
  const ids = [...new Set(rows.map((s) => s.row.variant))];
  const body = [['(le jeu tel quel)', ...bots.map((b) => cell(find(all, b), find(all, b)))],
    ...ids.map((id) => [variantOf(id)!.label, ...bots.map((b) => cell(find(all, b, id), find(all, b)))])];
  return `## Témoins : victoires en % (écart), durée d’une victoire\n\n${
    table(['Retiré', ...bots.map((b) => profile(b).label)], body)}`;
};

/** Qui inflige les coups, et qui porte le dernier. */
const causes = (all: readonly Stats[]): string => {
  const rows = all.filter((s) => s.row.group === 'ladder');
  if (!rows.length) return '';
  const names = [...new Set(rows.flatMap((s) => Object.keys(s.m2.causes)))].sort();
  const share = (of: Record<string, number>, name: string): string => {
    const total = Object.values(of).reduce((a, b) => a + b, 0);
    return total ? n((100 * (of[name] ?? 0)) / total, 0) : '-';
  };
  const part = (title: string, pick: (s: Stats) => Record<string, number>): string =>
    `## ${title}\n\n${table(['Auteur', ...rows.map(label)], names.map((k) => [k, ...rows.map((s) => share(pick(s), k))]))}`;
  return `${part('Coups reçus par auteur, en %', (s) => s.m2.causes)}\n\n${part('Coup fatal par auteur, en %', (s) => s.m2.fatal)}`;
};

export const reportM2 = (all: readonly Stats[]): string => {
  const rows = criteriaM2(all).map((c) => [c.name, c.threshold, c.result, c.met === null ? '-' : c.met ? 'oui' : 'NON']);
  return [rows.length ? `## Critères du Milestone 2\n\n${table(['Critère', 'Seuil', 'Résultat', 'Tenu'], rows)}` : '',
    ...lines(all), ablations(all), causes(all), fairnessM2(all)].filter(Boolean).join('\n\n');
};
