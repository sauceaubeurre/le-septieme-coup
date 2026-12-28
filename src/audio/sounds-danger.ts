// Le danger : le gaz qui siffle quand une lanterne change d'encre, puis le coup lui-même.
import type { Attack } from '../core/index.ts';
import { NOTE } from './scale.ts';
import { noise, tone } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

/** Une cloche d'église : bourdon, fondamentale, tierce mineure, quinte, octave. */
export const bell = (v: Voice, root: number, peak: number, decay: number) =>
  ([[0.5, 0.7, 1.2], [1, 1, 1], [1.2, 0.5, 0.75], [1.5, 0.3, 0.55], [2, 0.42, 0.4]] as const).map(([ratio, level, long]) =>
    tone(v, { from: root * ratio, peak: peak * level, decay: decay * long, attack: 0.004 }));

/** La bande du gaz, propre à chaque attaque : on les distingue les yeux fermés. */
const GAS: Record<Attack, [from: number, to: number, q: number]> = {
  thrust: [2600, 4200, 7], sweep: [1100, 2500, 5], spin: [900, 2900, 5],
  charge: [700, 1900, 4], rush: [2000, 6500, 8], wave: [1500, 3000, 9], censer: [1300, 3600, 5],
  toll: [800, 1600, 6], ember: [1200, 2400, 6], burst: [1200, 2400, 6],
};

export const createDangerSounds = (voices: Voices) => ({
  telegraph(attack: Attack, seconds: number, pan: number): void {
    const [from, to, q] = GAS[attack];
    const rise = Math.max(0.05, seconds * 0.82);
    voices.play(`gas-${attack}`, { priority: 3, length: rise + 0.15, pan, gap: 0.09 }, (v) => {
      const hiss = noise(v, { filter: 'bandpass', from, to, q, peak: 0.42, attack: rise, decay: 0.09 });
      if (attack === 'charge') return [hiss, noise(v, { filter: 'lowpass', from: 120, to: 260, peak: 0.5, attack: rise, decay: 0.1 })];
      if (attack === 'wave') return [hiss, ...bell(v, NOTE.d4, 0.05, 0.5)];
      // La chaîne de l'encensoir tinte pendant qu'il tombe.
      if (attack === 'censer') return [hiss, ...[0, 0.09, 0.21, 0.33].map((delay) => tone(v, { from: NOTE.a5 * 2.756, peak: 0.035, decay: 0.05, delay }))];
      return [hiss];
    });
  },
  strike(attack: Attack, pan: number): void {
    voices.play(`strike-${attack}`, { priority: 3, length: attack === 'wave' ? 2.2 : 0.5, pan, gap: 0.07, send: 0.2 }, (v) => {
      if (attack === 'wave') return bell(v, NOTE.d3, 0.22, 1.7);
      if (attack === 'censer') {
        return [
          noise(v, { filter: 'lowpass', from: 2400, to: 260, peak: 0.42, decay: 0.3 }),
          tone(v, { from: NOTE.d3, to: NOTE.d2, peak: 0.3, decay: 0.22 }),
        ];
      }
      if (attack === 'charge') {
        return [
          tone(v, { from: 90, to: 38, peak: 0.6, decay: 0.42 }),
          noise(v, { filter: 'lowpass', from: 700, to: 150, peak: 0.45, decay: 0.34 }),
        ];
      }
      if (attack === 'sweep' || attack === 'spin') {
        return [noise(v, { filter: 'bandpass', from: 320, to: 1500, q: 1.4, peak: 0.55, attack: 0.05, decay: 0.22 })];
      }
      const high = attack === 'rush';
      return [noise(v, { filter: 'bandpass', from: high ? 2600 : 1500, to: high ? 900 : 500, q: 1.6, peak: 0.34, decay: high ? 0.16 : 0.1 })];
    });
  },
  /** Le Prélat entre : un glas. */
  entrance(): void {
    voices.play('entrance', { priority: 2, length: 3.6, send: 0.5 }, (v) => [
      ...bell(v, NOTE.d3, 0.24, 2.6),
      tone(v, { from: NOTE.d2 * 0.5, peak: 0.4, decay: 1.8, attack: 0.02 }),
    ]);
  },
});
export type DangerSounds = ReturnType<typeof createDangerSounds>;
