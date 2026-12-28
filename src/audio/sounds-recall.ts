// Le rappel : la corde qui lâche, les balles qui sifflent, les six barres de métal, le clac au barillet.
import { LADDER, NOTE } from './scale.ts';
import { noise, pluck, tone } from './synth.ts';
import type { Voices } from './voices.ts';

/** Une barre frappée : quatre partiels de lame libre (GDD § 12). */
const BAR: readonly [ratio: number, level: number, decay: number][] = [
  [1, 1, 0.75], [2.756, 0.42, 0.4], [5.404, 0.2, 0.2], [8.933, 0.09, 0.1],
];
/** Les notes partent des côtés et finissent au centre. */
const PAN = [-0.9, 0.75, -0.55, 0.4, -0.2, 0];

export const createRecallSounds = (voices: Voices) => ({
  /** Le cran numéro `step` (0 à 5) sur la meilleure cible. */
  metal(step: number): void {
    const i = Math.max(0, Math.min(5, step));
    const f = LADDER[i]!;
    voices.play(`metal${i}`, { priority: 2, length: 0.8, pan: PAN[i]!, send: 0.3 }, (v) => [
      noise(v, { filter: 'highpass', from: 3500, peak: 0.3, decay: 0.003, attack: 0.0005 }),
      ...BAR.map(([ratio, level, decay]) => tone(v, { from: f * ratio, peak: 0.24 * level * (1 + i * 0.05), decay, attack: 0.001 })),
    ]);
  },
  /** Un retour qui touche sans faire monter le compte : un tintement mat, discret. */
  tick(pan: number): void {
    voices.play('tick', { priority: 2, length: 0.14, pan, gap: 0.045 }, (v) => [
      tone(v, { from: NOTE.a4 * 2.756, peak: 0.05, decay: 0.07 }),
      noise(v, { filter: 'bandpass', from: 2400, q: 3, peak: 0.16, decay: 0.03 }),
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
      noise(v, { filter: 'bandpass', from: 3200, q: 2.5, peak: 0.34, decay: 0.014, attack: 0.0005 }),
      tone(v, { type: 'triangle', from: NOTE.d4, to: NOTE.a3, peak: 0.16, decay: 0.05 }),
    ]);
  },
  /** La détente du rappel : la corde lâche et le plomb s'arrache. */
  release(): void {
    voices.play('release', { priority: 2, length: 0.7, send: 0.2 }, (v) => [
      pluck(v, NOTE.d2, 0.55, 0.65),
      noise(v, { filter: 'bandpass', from: 280, to: 2600, q: 1.1, peak: 0.34, attack: 0.09, decay: 0.16 }),
    ]);
  },
  launch(pan: number, index: number): void {
    voices.play('launch', { priority: 2, length: 0.2, pan, gap: 0.03 }, (v) => [
      noise(v, { filter: 'bandpass', from: 1500 + index * 180, to: 3600, q: 4, peak: 0.12, attack: 0.02, decay: 0.09 }),
    ]);
  },
});
export type RecallSounds = ReturnType<typeof createRecallSounds>;
