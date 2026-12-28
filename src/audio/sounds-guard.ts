// Le Prélat protégé et soigné : la montée chaude quand la cloche lui rend des forces, et le fer des chaînes
// de son escorte. Grave et rond : rien ne doit se prendre pour une annonce de coup.
import { NOTE } from './scale.ts';
import { bell } from './sounds-danger.ts';
import { lowpass, noise, tone } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

/** Un maillon qui tinte : une barre de métal, sourde. */
const link = (v: Voice, hz: number, peak: number, delay: number): AudioScheduledSourceNode =>
  tone(v, { from: hz * 2.756, peak, decay: 0.07, delay });

export const createGuardSounds = (voices: Voices) => ({
  /** La vie remonte : ré, la, ré, fa, l'un sur l'autre. */
  mend(pan: number): void {
    voices.play('mend', { priority: 2, length: 1.9, pan, send: 0.5, gap: 0.3 }, (v) => {
      const warm = lowpass(v, 1000);
      return [
        ...([[NOTE.d3, 0], [NOTE.a3, 0.17], [NOTE.d4, 0.34], [NOTE.f4, 0.51]] as const).map(([from, delay]) =>
          tone(warm, { type: 'triangle', from, peak: 0.1, attack: 0.12, decay: 0.95, delay })),
        tone(v, { from: NOTE.d2, peak: 0.16, attack: 0.35, decay: 1.1 }),
      ];
    });
  },
  /** L'armure arrive sur un blindé. */
  don(pan: number): void {
    voices.play('don', { priority: 1, length: 0.45, pan, gap: 0.2, send: 0.2 }, (v) => [
      noise(v, { filter: 'bandpass', from: 690, q: 3, peak: 0.4, decay: 0.1, delay: 0.16 }),
      tone(v, { from: 180, to: 118, peak: 0.24, decay: 0.18, delay: 0.16 }),
      link(lowpass(v, 1800), NOTE.a3, 0.06, 0.16),
    ]);
  },
  /** Une chaîne rompt. */
  snap(pan: number): void {
    voices.play('snap', { priority: 1, length: 0.4, pan, gap: 0.08, send: 0.2 }, (v) => [
      noise(v, { filter: 'bandpass', from: 1300, to: 420, q: 2, peak: 0.36, decay: 0.12 }),
      ...([[NOTE.d4, 0], [NOTE.a3, 0.06], [NOTE.c4, 0.13]] as const).map(([hz, at]) => link(lowpass(v, 1900), hz, 0.08, at)),
    ]);
  },
  /** La dernière : les chaînes s'écroulent, il n'est plus gardé. */
  unshackle(pan: number): void {
    voices.play('unshackle', { priority: 2, length: 1.6, pan, send: 0.4 }, (v) => [
      ...bell(lowpass(v, 900), NOTE.a2, 0.18, 1.1),
      noise(v, { filter: 'lowpass', from: 900, to: 140, peak: 0.34, decay: 0.45 }),
      ...[NOTE.f4, NOTE.d4, NOTE.c4, NOTE.a3, NOTE.f3].map((hz, i) => link(lowpass(v, 1900), hz, 0.09, i * 0.065)),
    ]);
  },
  /** Un coup sur un Prélat gardé : ses chaînes se tendent. */
  tinkle(pan: number): void {
    voices.play('tinkle', { priority: 1, length: 0.2, pan, gap: 0.14 }, (v) => [
      link(lowpass(v, 1500), NOTE.d4, 0.05, 0.012),
      link(lowpass(v, 1500), NOTE.a3, 0.045, 0.05),
    ]);
  },
});
export type GuardSounds = ReturnType<typeof createGuardSounds>;
