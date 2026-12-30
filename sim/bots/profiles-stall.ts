// Les témoins du 30 décembre : qui rue pour faire attendre comme un joueur le ferait, qui rue à cadence fixe
// sans rien lire, et les routines aveugles à comparer au placement actif sur le flanc.
import { AVERAGE, NOVICE, of, SKILLS } from './profile.ts';
import type { Profile } from './profile.ts';
import type { Routine } from './routine.ts';

const LEVELS = [['Novice', 'débutant', { ...NOVICE, mode: 'place' as const, ...SKILLS }], ['Average', 'correct', AVERAGE]] as const;
/** La ruée revient au plus tôt tous les 47 pas. */
export const BEATS = [47, 60, 90, 120] as const;

export const STALLERS: readonly Profile[] = LEVELS.flatMap(([key, label, level]) => [
  of(`seen${key}`, `voit l’annonce et rue pour la ralentir, ${label}`, { ...level, stallSeen: true }),
  ...BEATS.flatMap((every) => [0, 1, 2].map((third) =>
    of(`beat${every}-${third}-${key}`, `rue tous les ${every} pas (+${third}/3), ${label}`,
      { ...level, beat: { every, offset: Math.floor((third * every) / 3) } }))),
]);

const ROUTINES: readonly (readonly [string, string, Routine])[] = [
  ['post1', 'poste au centre', { kind: 'post', x: 640, y: 360 }],
  ['post2', 'poste en haut', { kind: 'post', x: 640, y: 160 }],
  ['post3', 'poste en bas à gauche', { kind: 'post', x: 400, y: 540 }],
  ['post4', 'poste à droite', { kind: 'post', x: 920, y: 360 }],
  ...([240, 360, 480] as const).flatMap((period) => (['boss', 'arena'] as const).map((around) =>
    [`loop-${around}-${period}`, `boucle ${around === 'boss' ? 'autour de lui' : 'dans l’arène'}, ${period} pas`,
      { kind: 'loop', around, period }] as const)),
  // Autour de la boucle qui a percé : périodes et rayons voisins.
  ...([180, 210, 270, 300] as const).map((period) =>
    [`loop-arena-${period}`, `boucle dans l’arène, ${period} pas`, { kind: 'loop', around: 'arena', period }] as const),
  ...([180, 260] as const).map((radius) =>
    [`loop-arena-240r${radius}`, `boucle de ${radius} px, 240 pas`, { kind: 'loop', around: 'arena', period: 240, radius }] as const),
  // L'aller-retour vertical trouvé par le critique, et ses voisins.
  ...([[640, 150], [640, 170], [640, 180], [640, 190], [640, 210], [560, 180], [400, 180]] as const).map(([x, period]) =>
    [`shuttle${x}-${period}`, `aller-retour à x = ${x}, ${period} pas`, { kind: 'shuttle', x, period }] as const),
];

/** Deux lectures de « sans correction » : sans la moindre réaction, ou en s'écartant des coups comme son niveau. */
export const BLIND: readonly Profile[] = LEVELS.flatMap(([key, label, level]) => ROUTINES.flatMap(([id, what, routine]) => [
  of(`${id}-${key}`, `${what}, sans réaction, ${label}`, { ...level, routine, reaction: Infinity }),
  of(`${id}-dodge-${key}`, `${what}, avec esquive, ${label}`, { ...level, routine }),
]));
