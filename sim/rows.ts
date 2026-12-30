// Les lignes de résultat : les robots, les règles retirées une par une, et le Milestone 2.
import { DEFAULT_TUNING, ms } from '../src/core/index.ts';
import type { Tuning } from '../src/core/index.ts';
import { BLIND, EXPLOITS, LAZY, METRONOMES, PROFILES, STALLERS, TRICKS, WITNESSES } from './bots/profiles.ts';
import { FIX_VARIANTS } from './variants-fix.ts';
import { M2_VARIANTS } from './variants.ts';
import type { Variant } from './variants.ts';

export type { Variant } from './variants.ts';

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

export const variantOf = (id: string): Variant | undefined => [...VARIANTS, ...M2_VARIANTS, ...FIX_VARIANTS].find((v) => v.id === id);

export const tuningOf = (id: string): Tuning => {
  const t = structuredClone(DEFAULT_TUNING);
  variantOf(id)?.apply(t);
  return t;
};

export type Group = 'base' | 'ablation' | 'auto' | 'exploit' | 'ladder' | 'lazy' | 'tricks' | 'know' | 'm2' | 'fix' | 'metro' | 'stall' | 'blind';
export interface Row { group: Group; bot: string; variant: string; auto: boolean }

/** Immobile et au hasard perdent toujours : on ne leur retire pas de règle. */
const HOPELESS = new Set(['idle', 'panic']);
const LADDER = ['idle', 'panic', 'novice', 'average', 'expert'];
/** Les façons paresseuses du Milestone 1, rejouées sur le Milestone 2. */
const LAZY_M1 = ['standStill', 'backpedal', 'singleShot', 'halfSalvo', 'spinBurst', 'shieldBurst', 'circle', 'distant', 'through'];
/** Ceux à qui l'on retire ennemis et outils. */
const PLAYERS = ['novice', 'average', 'expert'];

const listed = (group: Group, bots: readonly string[], variant = 'base'): Row[] =>
  bots.map((bot) => ({ group, bot, variant, auto: false }));

export const buildRows = (groups: readonly Group[], bots?: readonly string[], variants?: readonly string[]): Row[] => {
  const rows: Row[] = [];
  const ids = (list: readonly { id: string }[]): string[] => list.map((p) => p.id);
  for (const group of groups) {
    if (group === 'base') rows.push(...listed(group, ids(PROFILES)));
    if (group === 'ladder') rows.push(...listed(group, LADDER));
    if (group === 'lazy') rows.push(...listed(group, [...LAZY_M1, ...ids(LAZY)]));
    if (group === 'tricks') rows.push(...listed(group, ids(TRICKS)));
    if (group === 'know') rows.push(...listed(group, ids(WITNESSES)));
    if (group === 'exploit') rows.push(...listed(group, ids(EXPLOITS)));
    // Le métronome du dos, et le jeu normal au même niveau pour le comparer.
    if (group === 'metro') rows.push(...listed(group, ['novice', 'average', ...ids(METRONOMES)]));
    // Les trois façons de faire attendre : au pas 17 (extrême), après son délai, et à cadence fixe.
    if (group === 'stall') {
      rows.push(...listed(group, ['novice', 'average', 'expert', 'stallNovice', 'stallAverage', 'stallExpert', ...ids(STALLERS)]));
    }
    // Le flanc tenu activement, puis les routines qui ne regardent rien.
    if (group === 'blind') rows.push(...listed(group, ['novice', 'average', 'bandNovice', 'band', ...ids(BLIND)]));
    if (group === 'ablation') {
      for (const v of VARIANTS) rows.push(...listed(group, ids(PROFILES).filter((id) => !HOPELESS.has(id)), v.id));
    }
    // Les corrections du 30/12 : chaque variante seule, chez les joueurs et chez qui frappe en boucle.
    if (group === 'fix') {
      for (const v of FIX_VARIANTS) rows.push(...listed(group, bots ?? [...PLAYERS, 'shovelOnly', 'circleShovel', 'kiteShovel', 'spinShovel', 'dashSpamShovel'], v.id));
    }
    if (group === 'm2') for (const v of M2_VARIANTS) rows.push(...listed(group, bots ?? PLAYERS, v.id));
    if (group === 'auto') for (const bot of PLAYERS) rows.push({ group, bot, variant: 'base', auto: true });
  }
  return rows.filter((r) => (!bots || bots.includes(r.bot)) && (!variants || variants.includes(r.variant)));
};
