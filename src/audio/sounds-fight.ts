// Les gestes du combat : tir, clic à vide, plantage, ruée, coup reçu, mise à mort.
import { NOTE } from './scale.ts';
import { noise, tone } from './synth.ts';
import type { Voices } from './voices.ts';

export const createFightSounds = (voices: Voices) => ({
  shot(pan: number): void {
    voices.play('shot', { priority: 1, length: 0.3, pan, send: 0.22 }, (v) => [
      noise(v, { filter: 'highpass', from: 3800, peak: 0.34, decay: 0.012, attack: 0.0005 }),
      noise(v, { filter: 'lowpass', from: 3600, to: 320, peak: 0.55, decay: 0.17, attack: 0.001 }),
      tone(v, { from: NOTE.d3, to: NOTE.d2 * 0.7, peak: 0.6, decay: 0.13 }),
    ]);
  },
  /** Barillet vide : deux clics secs, aucun grave. */
  dry(): void {
    voices.play('dry', { priority: 1, length: 0.16, gap: 0.08 }, (v) => [
      noise(v, { filter: 'bandpass', from: 2600, q: 5, peak: 0.6, decay: 0.014, attack: 0.0005 }),
      noise(v, { filter: 'bandpass', from: 1700, q: 5, peak: 0.4, decay: 0.016, delay: 0.05, attack: 0.0005 }),
      tone(v, { type: 'triangle', from: NOTE.d5, peak: 0.07, decay: 0.05, delay: 0.05 }),
    ]);
  },
  /** Le bois du mur, le fer du bouclier, la poussière du quai. */
  plant(where: 'wall' | 'shield' | 'ground', pan: number): void {
    voices.play(`plant-${where}`, { priority: 1, length: 0.3, pan, gap: 0.05 }, (v) => {
      if (where === 'wall') {
        return [
          noise(v, { filter: 'bandpass', from: 750, q: 3, peak: 0.5, decay: 0.05 }),
          tone(v, { from: NOTE.d3, peak: 0.28, decay: 0.09 }),
        ];
      }
      if (where === 'shield') {
        return [
          tone(v, { from: NOTE.a4, peak: 0.12, decay: 0.2 }),
          tone(v, { from: NOTE.a4 * 2.756, peak: 0.06, decay: 0.12 }),
          noise(v, { filter: 'highpass', from: 2800, peak: 0.24, decay: 0.02 }),
        ];
      }
      return [
        noise(v, { filter: 'lowpass', from: 620, peak: 0.42, decay: 0.07 }),
        tone(v, { from: NOTE.a2, to: NOTE.d2, peak: 0.26, decay: 0.08 }),
      ];
    });
  },
  dash(): void {
    voices.play('dash', { priority: 1, length: 0.25 }, (v) => [
      noise(v, { filter: 'bandpass', from: 420, to: 2300, q: 1.2, peak: 0.34, attack: 0.035, decay: 0.15 }),
    ]);
  },
  /** Le coup reçu passe devant tout : il a la priorité du danger. */
  hurt(): void {
    voices.play('hurt', { priority: 3, length: 0.45, send: 0.2 }, (v) => [
      noise(v, { filter: 'lowpass', from: 2200, to: 180, peak: 0.55, decay: 0.22 }),
      tone(v, { type: 'sawtooth', from: NOTE.d3, to: NOTE.a2 * 0.5, peak: 0.3, decay: 0.34 }),
      tone(v, { type: 'square', from: NOTE.d2, peak: 0.16, decay: 0.24 }),
    ]);
  },
  /** La lanterne éclate. */
  kill(pan: number): void {
    voices.play('kill', { priority: 1, length: 0.35, pan, gap: 0.055, send: 0.3 }, (v) => [
      noise(v, { filter: 'highpass', from: 2600, peak: 0.24, decay: 0.11 }),
      tone(v, { from: NOTE.d6, peak: 0.055, decay: 0.14, delay: 0.012 }),
      tone(v, { from: NOTE.a5, peak: 0.055, decay: 0.2, delay: 0.035 }),
      tone(v, { from: 95, to: 44, peak: 0.34, decay: 0.16 }),
    ]);
  },
  splash(pan: number): void {
    voices.play('splash', { priority: 1, length: 0.2, pan, gap: 0.08 }, (v) => [
      noise(v, { filter: 'lowpass', from: 1100, to: 200, peak: 0.3, decay: 0.14 }),
    ]);
  },
});
export type FightSounds = ReturnType<typeof createFightSounds>;
