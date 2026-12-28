// Les grands moments : le grave du Septième Coup, le sifflet des cent secondes, la fin.
import { bell } from './sounds-danger.ts';
import { NOTE } from './scale.ts';
import { noise, pluck, tone, white } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

export interface Whistle { hold?: number; level?: number; cutoff?: number; fall?: number }

/** Le sifflet à vapeur : trois tubes en ré mineur, un vibrato, du souffle. `fall` : la note qui s'éloigne. */
export const steamWhistle = (v: Voice, o: Whistle = {}): AudioScheduledSourceNode[] => {
  const { hold = 1.05, level = 0.2, cutoff = 1900, fall = 1 } = o;
  const end = v.t + hold + 0.5;
  const horn = v.ctx.createBiquadFilter();
  horn.type = 'lowpass';
  horn.frequency.value = cutoff;
  const gain = v.ctx.createGain();
  gain.gain.setValueAtTime(0, v.t);
  gain.gain.linearRampToValueAtTime(level, v.t + 0.1);
  gain.gain.setValueAtTime(level, v.t + hold);
  gain.gain.exponentialRampToValueAtTime(0.0007, end);
  horn.connect(gain).connect(v.out);
  const wobble = v.ctx.createOscillator();
  const depth = v.ctx.createGain();
  wobble.frequency.value = 5.6;
  depth.gain.value = 3.2;
  wobble.connect(depth);
  const pipes = [NOTE.d4, NOTE.f4, NOTE.a4].map((hz) => {
    const osc = v.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(hz * 0.94, v.t);
    osc.frequency.exponentialRampToValueAtTime(hz, v.t + 0.16);
    osc.frequency.setValueAtTime(hz, v.t + hold * 0.6);
    osc.frequency.exponentialRampToValueAtTime(hz * fall, end);
    depth.connect(osc.frequency);
    osc.connect(horn);
    return osc;
  });
  const breath = v.ctx.createBufferSource();
  breath.buffer = white(v.ctx);
  breath.loop = true;
  breath.connect(horn);
  const sources = [wobble, breath, ...pipes];
  for (const source of sources) {
    source.start(v.t);
    source.stop(end + 0.05);
  }
  return sources;
};

export const createMomentSounds = (voices: Voices) => ({
  /** Un seul grave, de 55 à 38 Hz ; ses harmoniques le portent sur les petits haut-parleurs. */
  seventh(): void {
    voices.play('seventh', { priority: 2, length: 1.6, send: 0.35 }, (v) => [
      noise(v, { filter: 'highpass', from: 1400, peak: 0.5, decay: 0.045, attack: 0.0005 }),
      tone(v, { from: 55, to: 38, peak: 0.95, decay: 1.35, attack: 0.004 }),
      tone(v, { from: 110, to: 76, peak: 0.34, decay: 0.8, attack: 0.004 }),
      tone(v, { type: 'triangle', from: 220, to: 152, peak: 0.16, decay: 0.3 }),
      noise(v, { filter: 'lowpass', from: 900, to: 90, peak: 0.34, decay: 0.7 }),
    ]);
  },
  whistle(): void {
    voices.play('whistle', { priority: 2, length: 1.7, pan: -0.55, send: 0.4 }, (v) => steamWhistle(v));
  },
  won(): void {
    voices.play('won', { priority: 2, length: 2.4, send: 0.45 }, (v) =>
      [NOTE.d3, NOTE.a3, NOTE.d4, NOTE.f4, NOTE.a4, NOTE.d5].map((hz, i) => pluck(v, hz, 0.3, 1.6, i * 0.12)));
  },
  lost(): void {
    voices.play('lost', { priority: 3, length: 3.2, send: 0.5 }, (v) => [
      ...bell(v, NOTE.a2, 0.18, 2.2),
      pluck(v, NOTE.d2, 0.45, 1.8, 0.35),
    ]);
  },
});
export type MomentSounds = ReturnType<typeof createMomentSounds>;
