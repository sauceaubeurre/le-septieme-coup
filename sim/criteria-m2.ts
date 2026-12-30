// Les critères du Milestone 2 (CLAUDE.md, ROADMAP.md), sur les lignes présentes.
import type { Criterion } from './criteria.ts';
import { n } from './format.ts';
import { find } from './summary.ts';
import type { Stats } from './summary.ts';

/** Sorte retirée : le nom, puis la variante qui la retire. */
const ENEMIES: [string, string][] = [['pénitent', 'noPenitentAll'], ['blindé', 'noShield'], ['duelliste', 'noDuelist'],
  ['Sonneur', 'noRinger'], ['Thuriféraire', 'noThurifer']];
/** Les points que chaque marche de l'échelle doit gagner (CLAUDE.md, protocole 1). */
const STEP = 20;
/** Un écart moindre, sur 2 000 combats, ne dit rien : deux fois l'erreur type, à peu près. */
const NOISE = 3;

const ladder = (all: readonly Stats[]): Criterion[] => {
  const rows = ['idle', 'panic', 'novice', 'average', 'expert'].map((b) => find(all, b));
  const [idle, panic, novice, average, expert] = rows;
  if (!idle || !panic || !novice || !average || !expert) return [];
  const ratio = panic.medianAll / idle.medianAll;
  const steps = [novice.wins - panic.wins, average.wins - novice.wins, expert.wins - average.wins];
  // Au plafond (« correct » au-dessus de 80 %), la dernière marche se juge sur les victoires sans dégât.
  const capped = average.wins > 100 - STEP;
  return [
    {
      name: '« Panique » survit 1,5 fois plus longtemps qu’« immobile »', threshold: '1,5',
      result: `${n(panic.medianAll, 0)} contre ${n(idle.medianAll, 0)} s : ${n(ratio, 2)}`, met: ratio >= 1.5,
    },
    {
      name: 'Puis 20 points de victoires à chaque marche', threshold: 'panique, débutant, correct, expert',
      result: `${[panic, novice, average, expert].map((s) => n(s.wins)).join(' / ')} %`,
      met: steps.slice(0, capped ? 2 : 3).every((v) => v >= STEP),
    },
    ...(capped ? [{
      name: 'Au plafond : 20 points de victoires sans dégât', threshold: 'de « correct » à « expert »',
      result: `${n(average.clean)} puis ${n(expert.clean)} %`, met: expert.clean - average.clean >= STEP,
    }] : []),
  ];
};

const lazy = (all: readonly Stats[]): Criterion[] => {
  const average = find(all, 'average');
  const rows = all.filter((s) => s.row.group === 'lazy' && s.row.bot !== 'distant' && s.row.bot !== 'through')
    .sort((a, b) => b.wins - a.wins);
  const best = rows[0];
  if (!average || !best) return [];
  return [{
    name: 'Aucune façon paresseuse n’atteint « correct »', threshold: `au plus la moitié : ${n(average.wins / 2)} %`,
    result: `au mieux ${n(best.wins)} % (${best.row.bot}), puis ${n(rows[1]?.wins)} % (${rows[1]?.row.bot})`,
    met: best.wins <= average.wins / 2,
  }];
};

const enemies = (all: readonly Stats[]): Criterion[] => ENEMIES.flatMap(([name, id]) => {
  const swings = all.filter((s) => s.row.variant === id).flatMap((s) => {
    const base = find(all, s.row.bot);
    return base ? [{ bot: s.row.bot, from: base.wins, to: s.wins }] : [];
  }).sort((p, q) => Math.abs(q.to - q.from) - Math.abs(p.to - p.from));
  const top = swings[0];
  if (!top) return [];
  return [{
    name: `Le ${name} change un résultat`, threshold: `plus de ${NOISE} points`,
    result: `${top.bot} ${n(top.from)} puis ${n(top.to)} % sans lui`, met: Math.abs(top.to - top.from) > NOISE,
  }];
});

const fairness = (all: readonly Stats[]): Criterion[] => {
  const checked = all.flatMap((s) => (s.fairness && s.row.group === 'ladder' ? [s.fairness] : []));
  if (!checked.length) return [];
  const hits = checked.reduce((a, f) => a + f.hits, 0);
  const bad = checked.reduce((a, f) => a + f.hits - f.levels.reactive, 0);
  return [{
    name: 'Aucun coup inévitable', threshold: '0, en réagissant à 300 ms', result: `${bad} sur ${hits} coups (${n((100 * bad) / hits, 3)} %)`,
    met: bad === 0,
  }];
};

/** Règles du GDD vérifiées pas par pas : entrée à 200 px, quatre attaquants, 28 à l'écran. */
const rules = (all: readonly Stats[]): Criterion[] => {
  const rows = all.filter((s) => s.row.group === 'ladder' || s.row.group === 'lazy');
  if (!rows.length) return [];
  const total = (k: 'nearSpawns' | 'outSpawns'): number => Math.round(rows.reduce((a, s) => a + s.m2.counts[k] * s.fights, 0));
  const max = (k: 'maxAttackers' | 'maxCrowd' | 'calmCrowd'): number => Math.max(...rows.map((s) => s.m2[k]));
  const fought = rows.reduce((a, s) => a + s.fights, 0);
  return [
    {
      name: 'Rien à moins de 200 px, quatre attaquants au plus', threshold: '0 / 4',
      result: `${total('nearSpawns')} / ${max('maxAttackers')}`, met: total('nearSpawns') === 0 && max('maxAttackers') <= 4,
    },
    {
      name: 'La foule : 14 au plus, 28 après le sifflet', threshold: '14 / 28',
      result: `${max('calmCrowd')} / ${max('maxCrowd')}`, met: max('calmCrowd') <= 14 && max('maxCrowd') <= 28,
    },
    {
      name: 'Aucune apparition hors de l’écran', threshold: '0',
      result: `${total('outSpawns')} en ${fought} combats`, met: total('outSpawns') === 0,
    },
  ];
};

/** Le niveau d'un témoin se lit à la fin de son nom ; les abris sans suffixe sont de « correct ». */
const levelOf = (bot: string): string => (bot.endsWith('Novice') ? 'novice' : bot.endsWith('Expert') ? 'expert' : 'average');

/** Le meilleur d'une famille de témoins face au jeu normal de son niveau : +5 points au plus. */
const versus = (all: readonly Stats[], name: string, among: (s: Stats) => boolean): Criterion[] => {
  const over = all.filter(among).flatMap((s) => {
    const base = find(all, levelOf(s.row.bot));
    return base ? [{ bot: s.row.bot, wins: s.wins, gain: s.wins - base.wins }] : [];
  }).sort((a, b) => b.gain - a.gain);
  const best = over[0];
  if (!best) return [];
  return [{
    name, threshold: '+5 points au plus, à adresse égale',
    result: `au mieux ${best.bot} : ${n(best.wins)} %, soit ${best.gain > 0 ? '+' : ''}${n(best.gain)}`, met: best.gain <= 5,
  }];
};

/** Tenir le flanc en corrigeant sa place est du jeu (arbitrage du PDG) : les routines aveugles le contrôlent. */
const ACTIVE = new Set(['band', 'bandNovice']);

const shelter = (all: readonly Stats[]): Criterion[] => [
  ...versus(all, 'Aucune faille ne bat le jeu normal', (s) => s.row.group === 'exploit' && !ACTIVE.has(s.row.bot)
    && !s.row.bot.startsWith('stall')),
  ...versus(all, 'Attente : qui voit l’annonce et rue ne gagne pas', (s) => s.row.group === 'stall' && s.row.bot.startsWith('seen')),
  ...versus(all, 'Attente : ruer à cadence fixe ne gagne pas', (s) => s.row.group === 'stall' && s.row.bot.startsWith('beat')),
  ...versus(all, 'Attente : témoin extrême, qui rue au pas 17', (s) => s.row.group === 'stall' && s.row.bot.startsWith('stall')),
  ...versus(all, 'Flanc : un poste ou une boucle aveugle ne gagne pas',
    (s) => s.row.group === 'blind' && /^(post|loop|shuttle)/.test(s.row.bot)),
];

export const criteriaM2 = (all: readonly Stats[]): Criterion[] =>
  [...ladder(all), ...lazy(all), ...shelter(all), ...enemies(all), ...fairness(all), ...rules(all)];
