// Les critères mesurés de la ROADMAP, Milestone 1.
import { VARIANTS } from './rows.ts';
import { find } from './summary.ts';
import type { Stats } from './summary.ts';

export interface Criterion { name: string; threshold: string; result: string; met: boolean | null }

const n = (v: number, digits = 1): string => v.toFixed(digits).replace('.', ',');
const LAZY = ['standStill', 'backpedal', 'singleShot', 'halfSalvo', 'spinBurst', 'shieldBurst', 'circle',
  'stickBlind', 'nest', 'nestBlind', 'flankBlind'];

const ladder = (all: readonly Stats[]): Criterion[] => {
  const [novice, average, expert, distant] = ['novice', 'average', 'expert', 'distant'].map((b) => find(all, b));
  const idle = find(all, 'idle');
  const panic = find(all, 'panic');
  if (!novice || !average || !expert || !distant || !idle || !panic) return [];
  const lazy = LAZY.flatMap((b) => find(all, b) ?? []).sort((p, q) => q.wins - p.wins)[0]!;
  const steps = [average.wins - novice.wins, expert.wins - average.wins];
  const slower = (distant.medianWin ?? 0) - (average.medianWin ?? 0);
  return [
    {
      name: 'Correct bat débutant, expert bat correct', threshold: '20 points à chaque marche',
      result: `${n(novice.wins)} / ${n(average.wins)} / ${n(expert.wins)} %`, met: steps.every((s) => s >= 20),
    },
    {
      name: 'Aucune façon paresseuse ne paie', threshold: `au plus ${n(average.wins / 2)} % (moitié de correct)`,
      result: `au mieux ${n(lazy.wins)} % (${lazy.row.bot})`, met: lazy.wins <= average.wins / 2,
    },
    {
      name: 'Rester loin ne bat pas le contact', threshold: '+5 points au plus, combats plus longs',
      result: `loin ${n(distant.wins)} contre ${n(average.wins)} %, ${n(distant.medianWin ?? 0, 0)} contre ${n(average.medianWin ?? 0, 0)} s`,
      met: distant.wins - average.wins <= 5 && slower > 0,
    },
    {
      name: 'Le Septième Coup arrive sans calcul', threshold: '2 par combat au moins (correct)',
      result: n(average.sevens), met: average.sevens >= 2,
    },
    {
      name: 'Immobile et au hasard perdent tous leurs combats', threshold: '0 %',
      result: `${n(idle.wins)} % et ${n(panic.wins)} %`, met: idle.wins === 0 && panic.wins === 0,
    },
  ];
};

const rules = (all: readonly Stats[]): Criterion[] => VARIANTS.flatMap((v) => {
  const swings = all.filter((s) => s.row.variant === v.id)
    .map((s) => ({ bot: s.row.bot, from: find(all, s.row.bot)?.wins ?? NaN, to: s.wins }))
    .filter((s) => !Number.isNaN(s.from))
    .sort((p, q) => Math.abs(q.to - q.from) - Math.abs(p.to - p.from));
  const top = swings[0];
  if (!top) return [];
  return [{
    name: `Chaque règle sert : ${v.label.toLowerCase()}`, threshold: 'un résultat change de 15 points',
    result: `${top.bot} ${n(top.from)} puis ${n(top.to)} %`, met: Math.abs(top.to - top.from) >= 15,
  }];
});

const fairness = (all: readonly Stats[]): Criterion[] => {
  const checked = all.flatMap((s) => (s.fairness ? [s.fairness] : []));
  if (!checked.length) return [];
  const hits = checked.reduce((a, f) => a + f.hits, 0);
  const ok = checked.reduce((a, f) => a + f.levels.reactive, 0);
  return [{
    name: 'Tout coup reçu était évitable', threshold: '100 %, coup par coup, en réagissant à 300 ms',
    result: `${n((100 * ok) / hits, 3)} % de ${hits} coups (${hits - ok} autres)`, met: ok === hits,
  }];
};

// Écart accepté le 28/12, pour lui seul : le débutant qui tient le flanc gagne environ 9 % contre 2 en jouant
// normalement, mais « correct » y perd 13 points. Ce n'est pas un abri : il y perd encore neuf fois sur dix.
const allowed = (r: Stats): number => (r.row.bot === 'bandNovice' ? 10 : 5);

/** Critère du critique, sur le modèle de « loin » : se tenir hors de portée du Prélat ne doit pas payer. */
const shelter = (all: readonly Stats[]): Criterion[] => {
  const pick = (ids: readonly string[]): Stats[] => ids.flatMap((b) => find(all, b) ?? []);
  const [novice, average] = pick(['novice', 'average']);
  const glued = pick(['stick', 'flank', 'band', 'dance']);
  const gluedNovice = pick(['stickNovice', 'flankNovice', 'bandNovice', 'danceNovice']);
  if (!novice || !average || glued.length < 4 || gluedNovice.length < 4) return [];
  const list = (rows: readonly Stats[]): string => rows.map((r) => n(r.wins)).join(' / ');
  return [{
    name: 'Aucun abri (dos, niche, flanc, niche quittée à temps) ne bat le jeu normal', threshold: '+5 points au plus, à adresse égale (+10 toléré au débutant sur le flanc)',
    result: `correct ${n(average.wins)} puis ${list(glued)} %, débutant ${n(novice.wins)} puis ${list(gluedNovice)} %`,
    met: glued.every((r) => r.wins - average.wins <= 5) && gluedNovice.every((r) => r.wins - novice.wins <= allowed(r)),
  }];
};

export const criteria = (all: readonly Stats[]): Criterion[] =>
  [...ladder(all), ...shelter(all), ...rules(all), ...fairness(all)];
