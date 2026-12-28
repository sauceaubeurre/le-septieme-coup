// Le rappel : la corde qui lâche, les balles qui sifflent, les six barres de métal, le clac au barillet.
import { metal } from './metal.ts';
import { NOTE } from './scale.ts';
import { lowpass, noise, pluck, tone } from './synth.ts';
import type { Voices } from './voices.ts';

/** Les notes partent des côtés et finissent au centre. */
const PAN = [-0.9, 0.75, -0.55, 0.4, -0.2, 0];

export const createRecallSounds = (voices: Voices) => ({
  /** Le cran numéro `step` (0 à 5) sur la meilleure cible. */
  metal(step: number): void {
    const i = Math.max(0, Math.min(5, step));
    voices.play(`metal${i}`, { priority: 2, length: 0.8, pan: PAN[i]!, send: 0.25 }, (v) => metal(v, i));
  },
  /** Un retour qui touche sans faire monter le compte : un tintement mat, discret. */
  tick(pan: number): void {
    voices.play('tick', { priority: 2, length: 0.14, pan, gap: 0.045 }, (v) => [
      tone(v, { from: NOTE.a3 * 2.756, peak: 0.06, decay: 0.07 }),
      noise(v, { filter: 'bandpass', from: 1000, q: 3, peak: 0.15, decay: 0.03 }),
    ]);
  },
  /** Le bouclier pris de face : sourd, sans note qui monte. */
  clank(pan: number): void {
    voices.play('clank', { priority: 2, length: 0.3, pan, gap: 0.06 }, (v) => [
      tone(v, { type: 'square', from: NOTE.d3, peak: 0.09, decay: 0.1 }),
      tone(v, { from: NOTE.d3 * 2.756, peak: 0.12, decay: 0.22 }),
      noise(v, { filter: 'bandpass', from: 1100, q: 2, peak: 0.3, decay: 0.05 }),
    ]);
  },
  /** La balle rentre dans sa chambre. */
  clac(pan: number): void {
    voices.play('clac', { priority: 2, length: 0.12, pan, gap: 0.035 }, (v) => [
      noise(v, { filter: 'bandpass', from: 900, q: 2, peak: 0.36, decay: 0.018, attack: 0.001 }),
      tone(v, { type: 'triangle', from: NOTE.d3, to: NOTE.a2, peak: 0.22, decay: 0.07 }),
    ]);
  },
  /** La détente du rappel : la corde lâche et le plomb s'arrache. */
  release(): void {
    voices.play('release', { priority: 2, length: 0.7, send: 0.15 }, (v) => {
      const warm = lowpass(v, 900);
      return [
        pluck(warm, NOTE.d2, 0.5, 0.65),
        noise(warm, { filter: 'bandpass', from: 160, to: 750, q: 1.1, peak: 0.4, attack: 0.09, decay: 0.16 }),
      ];
    });
  },
  launch(pan: number, index: number): void {
    voices.play('launch', { priority: 2, length: 0.2, pan, gap: 0.03 }, (v) => [
      noise(v, { filter: 'bandpass', from: 520 + index * 80, to: 1300, q: 4, peak: 0.16, attack: 0.02, decay: 0.09 }),
    ]);
  },
});
export type RecallSounds = ReturnType<typeof createRecallSounds>;
