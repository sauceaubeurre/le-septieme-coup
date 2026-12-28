// Les briques : oscillateur, bruit filtré, corde pincée (Karplus-Strong).
import { createRandom } from './random.ts';
import type { Voice } from './voices.ts';

export const envelope = (g: AudioParam, t: number, peak: number, attack: number, decay: number): void => {
  g.setValueAtTime(0, t);
  g.linearRampToValueAtTime(peak, t + attack);
  g.exponentialRampToValueAtTime(0.0007, t + attack + decay);
};

export interface Shape { peak: number; decay: number; attack?: number; delay?: number; from: number; to?: number }

const play = (v: Voice, source: AudioScheduledSourceNode, head: AudioNode, s: Shape, offset = 0): AudioScheduledSourceNode => {
  const t = v.t + (s.delay ?? 0);
  const gain = v.ctx.createGain();
  envelope(gain.gain, t, s.peak, s.attack ?? 0.002, s.decay);
  head.connect(gain).connect(v.out);
  if (source instanceof AudioBufferSourceNode) source.start(t, offset);
  else source.start(t);
  source.stop(t + (s.attack ?? 0.002) + s.decay + 0.02);
  return source;
};

/** La même voix, mais tout ce qu'on y branche passe par un passe-bas. */
export const lowpass = (v: Voice, hz: number): Voice => {
  const filter = v.ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = hz;
  filter.Q.value = 0.6;
  filter.connect(v.out);
  return { ...v, out: filter };
};

export const tone = (v: Voice, s: Shape & { type?: OscillatorType }): AudioScheduledSourceNode => {
  const t = v.t + (s.delay ?? 0);
  const osc = v.ctx.createOscillator();
  osc.type = s.type ?? 'sine';
  osc.frequency.setValueAtTime(s.from, t);
  if (s.to) osc.frequency.exponentialRampToValueAtTime(s.to, t + (s.attack ?? 0.002) + s.decay);
  return play(v, osc, osc, s);
};

const banks = new WeakMap<BaseAudioContext, AudioBuffer>();

/** Deux secondes de bruit blanc, partagées par tous les sons d'un même contexte. */
export const white = (ctx: BaseAudioContext): AudioBuffer => {
  let buffer = banks.get(ctx);
  if (buffer) return buffer;
  buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  const random = createRandom(97);
  for (let i = 0; i < data.length; i++) data[i] = random() * 2 - 1;
  banks.set(ctx, buffer);
  return buffer;
};

let cursor = 0;

export const noise = (v: Voice, s: Shape & { filter: BiquadFilterType; q?: number }): AudioScheduledSourceNode => {
  const t = v.t + (s.delay ?? 0);
  const source = v.ctx.createBufferSource();
  source.buffer = white(v.ctx);
  source.loop = true;
  const filter = v.ctx.createBiquadFilter();
  filter.type = s.filter;
  filter.Q.value = s.q ?? 0.7;
  filter.frequency.setValueAtTime(s.from, t);
  if (s.to) filter.frequency.exponentialRampToValueAtTime(s.to, t + (s.attack ?? 0.002) + s.decay);
  source.connect(filter);
  cursor = (cursor + 0.137) % 1.8;
  return play(v, source, filter, s, cursor);
};

const strings = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>();

/** Une corde pincée : une boucle de bruit que sa propre moyenne éteint. */
export const pluck = (v: Voice, hz: number, peak: number, seconds: number, delay = 0): AudioScheduledSourceNode => {
  let cache = strings.get(v.ctx);
  if (!cache) strings.set(v.ctx, (cache = new Map()));
  const key = `${Math.round(hz)}:${seconds}`;
  let buffer = cache.get(key);
  if (!buffer) {
    const rate = v.ctx.sampleRate;
    buffer = v.ctx.createBuffer(1, Math.floor(rate * seconds), rate);
    const data = buffer.getChannelData(0);
    const random = createRandom(Math.round(hz));
    const period = Math.max(2, Math.round(rate / hz));
    for (let i = 0; i < data.length; i++) {
      data[i] = i < period ? random() * 2 - 1 : (data[i - period]! + data[i - period + 1]!) * 0.4975;
    }
    cache.set(key, buffer);
  }
  const source = v.ctx.createBufferSource();
  source.buffer = buffer;
  const gain = v.ctx.createGain();
  gain.gain.value = peak;
  source.connect(gain).connect(v.out);
  source.start(v.t + delay);
  return source;
};
