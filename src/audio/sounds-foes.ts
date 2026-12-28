// Les nouveaux venus : le glas du Sonneur (ce n'est pas un danger, rien ne siffle), la terre qui rend ses morts,
// le froid de l'encens, la phase du Prélat. Tout reste grave et rond.
import type { EnemyKind } from '../core/index.ts';
import { NOTE } from './scale.ts';
import { bell } from './sounds-danger.ts';
import { lowpass, noise, tone } from './synth.ts';
import type { Voices } from './voices.ts';

export const createFoeSounds = (voices: Voices) => ({
  /** La cloche commence : un coup profond, une seule fois par annonce. */
  toll(pan: number): void {
    voices.play('toll', { priority: 2, length: 2.2, pan, send: 0.4, gap: 0.25 }, (v) => bell(lowpass(v, 1100), NOTE.d3, 0.2, 1.8));
  },
  /** Le second coup, une quarte plus bas : les tombes s'ouvrent. */
  knell(pan: number): void {
    voices.play('knell', { priority: 2, length: 2, pan, send: 0.4, gap: 0.25 }, (v) => [
      ...bell(lowpass(v, 900), NOTE.a2, 0.23, 1.5),
      noise(v, { filter: 'lowpass', from: 260, to: 80, peak: 0.34, attack: 0.08, decay: 0.6 }),
    ]);
  },
  raise(pan: number): void {
    voices.play('raise', { priority: 1, length: 0.8, pan, gap: 0.3, send: 0.2 }, (v) => [
      noise(v, { filter: 'lowpass', from: 140, to: 620, peak: 0.34, attack: 0.3, decay: 0.3 }),
      tone(v, { from: NOTE.d2 * 0.75, to: NOTE.d2, peak: 0.22, attack: 0.2, decay: 0.4 }),
    ]);
  },
  /** L'encensoir jette sa fumée sur le plomb : un souffle qui part, puis le nuage qui tombe `fall` s après. */
  cloud(pan: number, fall: number): void {
    voices.play('cloud', { priority: 1, length: fall + 0.6, pan, gap: 0.2 }, (v) => [
      noise(lowpass(v, 1100), { filter: 'bandpass', from: 300, to: 820, q: 1.2, peak: 0.17, attack: 0.12, decay: 0.2 }),
      noise(v, { filter: 'lowpass', from: 560, to: 150, peak: 0.24, attack: 0.05, decay: 0.42, delay: fall }),
      tone(v, { from: 104, to: 62, peak: 0.1, attack: 0.03, decay: 0.3, delay: fall }),
    ]);
  },
  /** L'encens éteint une balle : un souffle qui retombe, un petit fer qui se tait, l'éteignoir qui se pose. */
  chill(pan: number): void {
    voices.play('chill', { priority: 1, length: 0.55, pan, gap: 0.12 }, (v) => [
      noise(lowpass(v, 1300), { filter: 'bandpass', from: 1050, to: 260, q: 0.9, peak: 0.36, attack: 0.015, decay: 0.36 }),
      tone(v, { from: NOTE.a3, to: NOTE.a3 * 0.94, peak: 0.09, decay: 0.3 }),
      tone(v, { from: NOTE.a2, to: NOTE.d2, peak: 0.24, attack: 0.004, decay: 0.13, delay: 0.11 }),
    ]);
  },
  /** Le Prélat change de phase : une trompe de locomotive et le bourdon. */
  phase(pan: number): void {
    voices.play('phase', { priority: 3, length: 2.6, pan, send: 0.45 }, (v) => {
      const horn = lowpass(v, 640);
      return [
        ...[NOTE.d2, NOTE.a2, NOTE.d3].map((from) => tone(horn, { type: 'sawtooth', from: from * 0.97, to: from, peak: 0.14, attack: 0.22, decay: 1.3 })),
        ...bell(lowpass(v, 1100), NOTE.d3, 0.14, 2),
        noise(v, { filter: 'lowpass', from: 900, to: 90, peak: 0.34, decay: 0.8 }),
      ];
    });
  },
  /** La cloche ou l'encensoir qui tombe avec son porteur. */
  fall(kind: EnemyKind, pan: number): void {
    if (kind !== 'ringer' && kind !== 'thurifer') return;
    const ring = kind === 'ringer' ? NOTE.d3 : NOTE.a3;
    voices.play(`fall-${kind}`, { priority: 1, length: 0.9, pan, gap: 0.1, send: 0.3 }, (v) => [
      ...bell(lowpass(v, 1300), ring * 1.03, 0.12, 0.45),
      noise(v, { filter: 'bandpass', from: 700, q: 1.5, peak: 0.3, decay: 0.09, delay: 0.14 }),
    ]);
  },
});
export type FoeSounds = ReturnType<typeof createFoeSounds>;
