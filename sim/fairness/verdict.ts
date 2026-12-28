// Ce que le contrôle d'équité rend, et comment on additionne les combats.

/**
 * reactive : sortie en réagissant 300 ms après l'annonce (le robot « correct ») ;
 * instant : seulement en réagissant à l'annonce même ; early : seulement en s'étant placée 0,5 s avant ;
 * none : aucune sortie trouvée ; unknown : auteur du coup non retrouvé.
 */
export type Level = 'reactive' | 'instant' | 'early' | 'none' | 'unknown';
export interface Example { seed: number; step: number; cause: string; level: Level }
export interface Fairness {
  hits: number; levels: Record<Level, number>; examples: Example[];
  /** Coups non évitables à 300 ms : par auteur, et combien avec la ruée indisponible. */
  causes: Record<string, number>; noDash: number;
  /** Tous les coups par auteur, et ceux que seule la pelle évitait. */
  by: Record<string, number>; swing: number;
}

export const emptyFairness = (): Fairness => ({
  hits: 0, levels: { reactive: 0, instant: 0, early: 0, none: 0, unknown: 0 }, examples: [], causes: {},
  noDash: 0, by: {}, swing: 0,
});

/** Les pires d'abord, et un seul exemple par auteur et par niveau : il faut pouvoir les reproduire tous. */
const ORDER: Level[] = ['none', 'unknown', 'early', 'instant', 'reactive'];

export const addFairness = (into: Fairness, more: Fairness): void => {
  into.hits += more.hits;
  into.noDash += more.noDash;
  into.swing += more.swing;
  for (const k of Object.keys(into.levels) as Level[]) into.levels[k] += more.levels[k];
  for (const [k, v] of Object.entries(more.causes)) into.causes[k] = (into.causes[k] ?? 0) + v;
  for (const [k, v] of Object.entries(more.by)) into.by[k] = (into.by[k] ?? 0) + v;
  const seen = new Map<string, Example>();
  for (const e of [...into.examples, ...more.examples]) {
    const key = `${e.level} ${e.cause}`;
    const known = seen.get(key);
    if (!known || e.seed < known.seed) seen.set(key, e);
  }
  into.examples = [...seen.values()].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level) || a.seed - b.seed);
};
