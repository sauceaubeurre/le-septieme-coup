// Le danger : le gaz qui siffle quand une lanterne change d'encre, puis le coup lui-même. Le pénitent et le
// duelliste ont deux voix au choix (F1) : le sifflet d'origine, ou la vapeur et le fer (sounds-steam.ts).
import type { Attack } from '../core/index.ts';
import type { Cues } from './contracts.ts';
import { NOTE } from './scale.ts';
import { steamStrike, steamWarning } from './sounds-steam.ts';
import { lowpass, noise, tone } from './synth.ts';
import type { Voice, Voices } from './voices.ts';
import { riseOf } from './warnings.ts';

/** Une cloche d'église : bourdon, fondamentale, tierce mineure, quinte, octave. */
export const bell = (v: Voice, root: number, peak: number, decay: number) =>
  ([[0.5, 0.7, 1.2], [1, 1, 1], [1.2, 0.5, 0.75], [1.5, 0.3, 0.55], [2, 0.42, 0.4]] as const).map(([ratio, level, long]) =>
    tone(v, { from: root * ratio, peak: peak * level, decay: decay * long, attack: 0.004 }));

/** La cloche du Sonneur n'est pas un danger : elle ne siffle pas (voir sounds-foes.ts). */
export type Threat = Exclude<Attack, 'toll'>;

/** La bande du gaz, propre à chaque attaque : on les distingue les yeux fermés. */
const GAS: Record<Threat, [from: number, to: number, q: number]> = {
  thrust: [2600, 4200, 7], sweep: [1100, 2500, 5], spin: [900, 2900, 5],
  charge: [700, 1900, 4], rush: [2000, 6500, 8], wave: [1500, 3000, 9], censer: [1300, 3600, 5],
  ember: [380, 1100, 3], burst: [170, 1000, 1.2],
};

export const createDangerSounds = (voices: Voices, cues: () => Cues) => ({
  /** `again` : l'annonce reprend après une attente, sans le loquet ni l'écart entre deux mêmes sons. */
  telegraph(attack: Threat, seconds: number, pan: number, tag?: string, again = false): void {
    const [from, to, q] = GAS[attack];
    const rise = riseOf(seconds);
    const name = again ? `gas-${attack}-${tag}` : `gas-${attack}`;
    voices.play(name, { priority: 3, length: rise + 0.15, pan, gap: again ? 0 : 0.09, ...(tag ? { tag } : {}) }, (v) => {
      if ((attack === 'thrust' || attack === 'rush') && cues() === 'steam') return steamWarning(v, attack, rise);
      // Le balayage couronné siffle comme le balayage, avec dessous un souffle de forge qui monte, et trois coups
      // de métal de plus en plus serrés : la couronne.
      if (attack === 'burst') {
        const forge = lowpass(v, 1100);
        const [low, high, sharp] = GAS.sweep;
        return [
          noise(v, { filter: 'bandpass', from: low, to: high, q: sharp, peak: 0.28, attack: rise, decay: 0.09 }),
          noise(forge, { filter: 'lowpass', from: 170, to: 1000, q: 1.2, peak: 0.62, attack: rise, decay: 0.08 }),
          tone(forge, { type: 'sawtooth', from: NOTE.d2, to: NOTE.a2, peak: 0.15, attack: rise, decay: 0.07 }),
          ...[0, 0.55, 0.85].map((k) => tone(forge, { from: NOTE.d4, peak: 0.08, decay: 0.07, delay: rise * k })),
        ];
      }
      // La braise gronde au lieu de siffler : la chaîne tinte pendant que l'encensoir tournoie.
      if (attack === 'ember') {
        const warm = lowpass(v, 1400);
        return [
          noise(warm, { filter: 'bandpass', from, to, q, peak: 0.55, attack: rise, decay: 0.09 }),
          ...[0, 0.14, 0.27].map((delay) => tone(warm, { from: NOTE.d4 * 2.756, peak: 0.045, decay: 0.06, delay })),
        ];
      }
      const hiss = noise(v, { filter: 'bandpass', from, to, q, peak: 0.42, attack: rise, decay: 0.09 });
      if (attack === 'charge') return [hiss, noise(v, { filter: 'lowpass', from: 120, to: 260, peak: 0.5, attack: rise, decay: 0.1 })];
      if (attack === 'wave') return [hiss, ...bell(v, NOTE.d4, 0.05, 0.5)];
      // La chaîne de l'encensoir tinte pendant qu'il tombe.
      if (attack === 'censer') return [hiss, ...[0, 0.09, 0.21, 0.33].map((delay) => tone(v, { from: NOTE.a5 * 2.756, peak: 0.035, decay: 0.05, delay }))];
      return [hiss];
    });
  },
  strike(attack: Threat, pan: number): void {
    voices.play(`strike-${attack}`, { priority: 3, length: attack === 'wave' ? 2.2 : 0.5, pan, gap: 0.07, send: 0.2 }, (v) => {
      if (attack === 'wave') return bell(v, NOTE.d3, 0.22, 1.7);
      if ((attack === 'thrust' || attack === 'rush') && cues() === 'steam') return steamStrike(v, attack);
      const swoosh = () => noise(v, { filter: 'bandpass', from: 320, to: 1500, q: 1.4, peak: 0.55, attack: 0.05, decay: 0.22 });
      // Balayage couronné : le souffle de la masse, un « vouf » grave et cinq craquements quand les braises partent.
      if (attack === 'burst') {
        return [
          swoosh(),
          noise(v, { filter: 'lowpass', from: 1700, to: 170, peak: 0.55, attack: 0.008, decay: 0.38 }),
          tone(v, { from: 132, to: 46, peak: 0.42, decay: 0.34 }),
          ...[0, 0.018, 0.04, 0.066, 0.1].map((delay, i) =>
            noise(v, { filter: 'bandpass', from: 720 + i * 90, q: 4, peak: 0.3, decay: 0.03, delay })),
        ];
      }
      if (attack === 'ember') {
        return [
          noise(v, { filter: 'lowpass', from: 1400, to: 260, peak: 0.42, attack: 0.02, decay: 0.24 }),
          tone(v, { from: 140, to: 60, peak: 0.3, decay: 0.2 }),
        ];
      }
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
      if (attack === 'sweep' || attack === 'spin') return [swoosh()];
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
