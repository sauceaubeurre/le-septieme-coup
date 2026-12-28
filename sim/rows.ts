// Les lignes de résultat : quatorze robots, cinq règles retirées une par une, la recharge automatique
// et les abris que le critique cherche à exploiter.
import { DEFAULT_TUNING, ms } from '../src/core/index.ts';
import type { Tuning } from '../src/core/index.ts';
import { EXPLOITS, PROFILES } from './bots/profiles.ts';

export interface Variant { id: string; label: string; apply: (t: Tuning) => void }

/** Les règles du tableau « Règle retirée » du GDD § 2. */
export const VARIANTS: readonly Variant[] = [
  { id: 'noOpenBarrel', label: 'Sans barillet ouvert', apply: (t) => { t.rules.openBarrel = false; } },
  { id: 'noColdLead', label: 'Sans plomb froid', apply: (t) => { t.rules.coldLead = false; } },
  {
    id: 'noWhite', label: 'Sans plomb blanc ni pression à distance',
    apply: (t) => { t.heat.white = 1; t.boss.restFar = t.boss.rest; },
  },
  { id: 'notchMemory', label: 'Crans qui restent 3 s', apply: (t) => { t.rules.notchMemory = ms(3000); } },
  { id: 'noWhistle', label: 'Sans sifflet du train', apply: (t) => { t.rules.whistle = false; } },
];

export const tuningOf = (id: string): Tuning => {
  const t = structuredClone(DEFAULT_TUNING);
  VARIANTS.find((v) => v.id === id)?.apply(t);
  return t;
};

export type Group = 'base' | 'ablation' | 'auto' | 'exploit';
export interface Row { group: Group; bot: string; variant: string; auto: boolean }

/** Immobile et au hasard perdent toujours : on ne leur retire pas de règle. */
const HOPELESS = new Set(['idle', 'panic']);

export const buildRows = (groups: readonly Group[], bots?: readonly string[]): Row[] => {
  const rows: Row[] = [];
  if (groups.includes('base')) {
    for (const p of PROFILES) rows.push({ group: 'base', bot: p.id, variant: 'base', auto: false });
  }
  if (groups.includes('ablation')) {
    for (const v of VARIANTS) {
      for (const p of PROFILES) if (!HOPELESS.has(p.id)) rows.push({ group: 'ablation', bot: p.id, variant: v.id, auto: false });
    }
  }
  if (groups.includes('auto')) {
    for (const bot of ['novice', 'average', 'expert']) rows.push({ group: 'auto', bot, variant: 'base', auto: true });
  }
  if (groups.includes('exploit')) {
    for (const p of EXPLOITS) rows.push({ group: 'exploit', bot: p.id, variant: 'base', auto: false });
  }
  return bots ? rows.filter((r) => bots.includes(r.bot)) : rows;
};
