// Les six notes de retour (GDD § 12) : une lourde barre de métal, frappée. Tout vit dans les graves et
// les médiums : la fondamentale est une octave sous la corde, et un passe-bas retient les aigus.
import { LADDER } from './scale.ts';
import { lowpass, noise, tone } from './synth.ts';
import type { Voice } from './voices.ts';

/** Les rapports d'une lame libre. Les partiels aigus restent faibles et courts. */
const BAR: readonly [ratio: number, level: number, decay: number][] = [
  [1, 1, 0.7], [2.756, 0.3, 0.24], [5.404, 0.05, 0.07], [8.933, 0.01, 0.035],
];

/** La note du cran `step`, de 0 à 5 : ré grave à ré médium. */
export const metal = (v: Voice, step: number): AudioScheduledSourceNode[] => {
  const f = LADDER[step]! / 2;
  const warm = lowpass(v, 1600);
  const loud = 1 + step * 0.05;
  return [
    // Le claquement : un choc sourd de 25 ms, à la place du clic aigu.
    noise(warm, { filter: 'bandpass', from: 620, q: 0.9, peak: 0.62, decay: 0.025, attack: 0.001 }),
    // La masse : l'octave du dessous, qui retombe. Puis le corps, à l'octave du dessus, pour les petits haut-parleurs.
    tone(warm, { from: f * 0.53, to: f * 0.5, peak: 0.13 * loud, decay: 0.24, attack: 0.002 }),
    tone(warm, { from: f * 2, peak: 0.12 * loud, decay: 0.34, attack: 0.002 }),
    // Deux fondamentales à 0,6 % d'écart battent lentement : le métal s'entend sans aigus.
    tone(warm, { from: f * 1.006, peak: 0.09 * loud, decay: 0.45, attack: 0.002 }),
    ...BAR.map(([ratio, level, decay]) => tone(warm, { from: f * ratio, peak: 0.27 * level * loud, decay, attack: 0.002 })),
  ];
};
