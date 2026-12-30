// D'une liste de combats à une ligne de tableau.
import { addFairness, emptyFairness } from './fairness/check.ts';
import type { Fairness } from './fairness/check.ts';
import type { Outcome } from './fight.ts';
import { summarizeM2 } from './summary-m2.ts';
import type { M2Stats } from './summary-m2.ts';
import type { Row } from './rows.ts';

export interface Stats {
  row: Row; fights: number; wins: number; medianWin: number | null; medianAll: number;
  /** Combats gagnés sans un seul coup reçu, en %. */
  clean: number;
  /** Défaites, en % de tous les combats : Alma tombée, ou le train parti sans elle. */
  deaths: number; departures: number;
  sevensPerMinute: number;
  sevens: number; hitsPerMinute: number; red: number; bossDps: number; timeouts: number;
  m2: M2Stats;
  fairness?: Fairness;
}

export const median = (values: number[]): number | null =>
  values.length ? values.slice().sort((a, b) => a - b)[values.length >> 1]! : null;
export const mean = (values: number[]): number => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0);

export const summarize = (row: Row, list: readonly Outcome[]): Stats => {
  const stats: Stats = {
    row,
    fights: list.length,
    wins: 100 * mean(list.map((r) => +r.won)),
    clean: 100 * mean(list.map((r) => +(r.won && r.hits === 0))),
    medianWin: median(list.filter((r) => r.won).map((r) => r.seconds)),
    medianAll: median(list.map((r) => r.seconds)) ?? 0,
    sevens: mean(list.map((r) => r.sevens)),
    deaths: 100 * mean(list.map((r) => +(!r.won && !r.timeout && !r.m2.counts.departed))),
    departures: 100 * mean(list.map((r) => r.m2.counts.departed)),
    sevensPerMinute: (60 * list.reduce((a, r) => a + r.sevens, 0)) / Math.max(1, list.reduce((a, r) => a + r.seconds, 0)),
    hitsPerMinute: mean(list.map((r) => (r.hits / r.seconds) * 60)),
    red: 100 * mean(list.map((r) => r.red / Math.max(1, r.returned))),
    // Comme au calcul jetable : seulement les combats où le Prélat a vécu plus de 2 s.
    bossDps: mean(list.filter((r) => r.bossSeconds > 2).map((r) => r.bossDamage / r.bossSeconds)),
    timeouts: 100 * mean(list.map((r) => +r.timeout)),
    m2: summarizeM2(list),
  };
  const checked = list.flatMap((r) => (r.fairness ? [r.fairness] : []));
  if (checked.length) {
    stats.fairness = emptyFairness();
    for (const f of checked) addFairness(stats.fairness, f);
  }
  return stats;
};

export const find = (all: readonly Stats[], bot: string, variant = 'base', auto = false): Stats | undefined =>
  all.find((s) => s.row.bot === bot && s.row.variant === variant && s.row.auto === auto);
