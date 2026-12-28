// Les critères mesurés de la ROADMAP, Milestone 1.
import { VARIANTS } from './rows.ts';
import { find } from './summary.ts';
import type { Stats } from './summary.ts';

export interface Criterion { name: string; threshold: string; result: string; met: boolean | null }

const n = (v: number, digits = 1): string => v.toFixed(digits).replace('.', ',');
const LAZY = ['standStill', 'backpedal', 'singleShot', 'halfSalvo', 'spinBurst', 'shieldBurst', 'circle'];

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

export const criteria = (all: readonly Stats[]): Criterion[] => [...ladder(all), ...rules(all), ...fairness(all)];
