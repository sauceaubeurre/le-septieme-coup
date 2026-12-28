// Les grands moments : le grave du Septième Coup, le sifflet du train, la fin.
import { bell } from './sounds-danger.ts';
import { NOTE } from './scale.ts';
import { envelope, noise, pluck, tone, white } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

/** Le sifflet à vapeur : trois tubes en ré mineur, un vibrato, du souffle. */
const whistle = (v: Voice): AudioScheduledSourceNode[] => {
  const horn = v.ctx.createBiquadFilter();
  horn.type = 'lowpass';
  horn.frequency.value = 1900;
  const gain = v.ctx.createGain();
  envelope(gain.gain, v.t, 0.2, 0.1, 0.001);
  gain.gain.cancelScheduledValues(v.t + 0.1);
  gain.gain.setValueAtTime(0.2, v.t + 0.1);
  gain.gain.setValueAtTime(0.2, v.t + 1.05);
  gain.gain.exponentialRampToValueAtTime(0.0007, v.t + 1.55);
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
    source.stop(v.t + 1.6);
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
    voices.play('whistle', { priority: 2, length: 1.7, pan: -0.55, send: 0.4 }, whistle);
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
