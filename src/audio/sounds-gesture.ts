// Les réponses aux gestes du Milestone 2 : la pelle, ce qu'elle cogne, le frôlement, le clou. Chaud et grave.
import { NOTE } from './scale.ts';
import { lowpass, noise, pluck, tone } from './synth.ts';
import type { Voices } from './voices.ts';

export const createGestureSounds = (voices: Voices) => ({
  /** Le fer fend l'air. */
  swing(): void {
    voices.play('swing', { priority: 2, length: 0.25 }, (v) => [
      noise(v, { filter: 'bandpass', from: 240, to: 1100, q: 0.8, peak: 1.1, attack: 0.025, decay: 0.14 }),
      tone(v, { type: 'triangle', from: 190, to: 90, peak: 0.26, decay: 0.13 }),
    ]);
  },
  shove(pan: number): void {
    voices.play('shove', { priority: 1, length: 0.25, pan, gap: 0.05 }, (v) => [
      tone(v, { from: 135, to: 55, peak: 0.6, decay: 0.16 }),
      noise(v, { filter: 'lowpass', from: 760, to: 180, peak: 0.36, decay: 0.1 }),
    ]);
  },
  /** La braise renvoyée sonne sur le fer : une note juste, qu'on reconnaît. */
  reflect(pan: number): void {
    voices.play('reflect', { priority: 2, length: 0.5, pan, gap: 0.05, send: 0.25 }, (v) => {
      const warm = lowpass(v, 1500);
      return [
        noise(warm, { filter: 'bandpass', from: 900, q: 2, peak: 0.6, decay: 0.03 }),
        tone(warm, { from: NOTE.d4, peak: 0.34, decay: 0.34 }),
        tone(warm, { from: NOTE.d4 * 2.756, peak: 0.08, decay: 0.16 }),
        tone(warm, { type: 'square', from: NOTE.d3, peak: 0.11, decay: 0.1 }),
      ];
    });
  },
  burn(pan: number): void {
    voices.play('burn', { priority: 1, length: 0.45, pan, gap: 0.07 }, (v) => [
      noise(v, { filter: 'lowpass', from: 1200, to: 200, peak: 0.4, attack: 0.02, decay: 0.28 }),
      tone(v, { from: 110, to: 52, peak: 0.28, decay: 0.2 }),
    ]);
  },
  /** Le frôlement : un souffle qui passe et un « toc » juste après. */
  graze(): void {
    voices.play('graze', { priority: 2, length: 0.28, gap: 0.08 }, (v) => [
      noise(v, { filter: 'bandpass', from: 320, to: 1300, q: 2.2, peak: 0.34, attack: 0.02, decay: 0.1 }),
      tone(v, { from: NOTE.d4, peak: 0.16, decay: 0.1, delay: 0.07 }),
      tone(v, { from: NOTE.d3, peak: 0.14, decay: 0.09, delay: 0.07 }),
    ]);
  },
  /** Le clou grince dans le bois : plus aigu à mesure qu'il sort, mais toujours sourd. */
  loosen(charge: number): void {
    voices.play('loosen', { priority: 2, length: 0.35 }, (v) => {
      const warm = lowpass(v, 850);
      const from = 112 + charge * 34;
      return [
        tone(warm, { type: 'sawtooth', from, to: from * 1.25, peak: 0.1, attack: 0.03, decay: 0.16, delay: 0.09 }),
        noise(warm, { filter: 'bandpass', from: 760, q: 4, peak: 0.24, decay: 0.03, delay: 0.09 }),
      ];
    });
  },
  /** Le clou arraché, et un accord qui monte : une vie de plus. */
  heal(): void {
    voices.play('heal', { priority: 2, length: 1.6, send: 0.4 }, (v) => {
      const warm = lowpass(v, 1500);
      return [
        noise(warm, { filter: 'bandpass', from: 420, to: 1000, q: 3, peak: 0.34, attack: 0.07, decay: 0.08 }),
        ...[NOTE.d3, NOTE.a3, NOTE.d4].map((from, i) => pluck(warm, from, 0.17, 1.1, 0.13 + i * 0.09)),
      ];
    });
  },
  /** Pressée pendant sa recharge : un coup mat sur du bois, rien de plus. */
  dry(): void {
    voices.play('shovel-dry', { priority: 1, length: 0.12, gap: 0.09 }, (v) => [
      // Le « toc » du bois, qu'un petit haut-parleur rend, puis le corps plus bas.
      noise(v, { filter: 'bandpass', from: 640, to: 520, q: 3, peak: 2.8, attack: 0.001, decay: 0.032 }),
      noise(v, { filter: 'bandpass', from: 340, to: 200, q: 2.2, peak: 1.8, attack: 0.001, decay: 0.055 }),
      tone(v, { from: 170, to: 110, peak: 0.46, attack: 0.002, decay: 0.07 }),
    ]);
  },
  /** La pelle est revenue. */
  ready(): void {
    voices.play('ready', { priority: 1, length: 0.2, gap: 0.2 }, (v) => [
      tone(v, { type: 'triangle', from: NOTE.a3, peak: 0.13, decay: 0.08 }),
      tone(v, { type: 'triangle', from: NOTE.d4, peak: 0.11, decay: 0.1, delay: 0.06 }),
    ]);
  },
});
export type GestureSounds = ReturnType<typeof createGestureSounds>;
