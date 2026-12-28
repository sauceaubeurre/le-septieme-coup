// Les annonces B du pénitent et du duelliste, à la place des sifflets aigus : la vapeur d'une soupape et le métal
// des rails. Chacun garde son rythme : un seul souffle qui enfle pour le pénitent, deux doubles coups de roue
// pour le duelliste. La couronne garde ses trois coups de métal (sounds-danger.ts).
import { lowpass, noise, tone } from './synth.ts';
import type { Voice } from './voices.ts';

export type Steamed = 'thrust' | 'rush';

/** Un coup sur du fer : la fondamentale et deux partiels de barre, brefs. Les partiels s'entendent sur un portable. */
const knock = (v: Voice, hz: number, peak: number, delay: number): AudioScheduledSourceNode[] =>
  ([[1, 0.6, 0.11], [2.756, 1, 0.06], [5.404, 0.35, 0.03]] as const).map(([ratio, level, decay]) =>
    tone(v, { from: hz * ratio, to: hz * ratio * 0.97, peak: peak * level, decay, delay }));

/** L'annonce, qui enfle pendant `rise` secondes. */
export const steamWarning = (v: Voice, attack: Steamed, rise: number): AudioScheduledSourceNode[] => {
  const warm = lowpass(v, 1900);
  if (attack === 'thrust') {
    // La soupape : un loquet de fer, puis un seul souffle jusqu'au coup.
    return [
      ...knock(warm, 196, 0.08, 0),
      noise(warm, { filter: 'bandpass', from: 420, to: 1000, q: 0.8, peak: 0.4, attack: rise, decay: 0.09 }),
      noise(warm, { filter: 'lowpass', from: 220, to: 480, peak: 0.18, attack: rise, decay: 0.09 }),
    ];
  }
  // La ruée : les roues sur le joint du rail, deux fois deux coups, de plus en plus forts, sur une vapeur qui monte.
  return [
    noise(warm, { filter: 'bandpass', from: 380, to: 1100, q: 1, peak: 0.24, attack: rise, decay: 0.07 }),
    ...[0, 0.07, rise * 0.62, rise * 0.62 + 0.07].flatMap((delay, i) => [
      ...knock(warm, 196, 0.12 + i * 0.02, delay),
      noise(warm, { filter: 'bandpass', from: 900, to: 560, q: 1.4, peak: 0.47 + i * 0.065, attack: 0.008, decay: 0.055, delay }),
    ]),
  ];
};

/** Le coup : une bouffée sourde et un choc de fer. */
export const steamStrike = (v: Voice, attack: Steamed): AudioScheduledSourceNode[] => {
  const rush = attack === 'rush';
  return [
    noise(v, { filter: 'lowpass', from: rush ? 1600 : 1300, to: 300, peak: rush ? 0.5 : 0.27, attack: 0.006, decay: rush ? 0.22 : 0.13 }),
    ...knock(v, rush ? 147 : 165, rush ? 0.2 : 0.11, 0),
  ];
};
