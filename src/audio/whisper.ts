// Essai de la voix (GDD § 12) : « Maman ? » chuchoté, un souffle passé dans trois formants.
import { white } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

/** L'interrupteur : `?voix=0` dans l'adresse la coupe. */
export const voiceWanted = (): boolean =>
  typeof location === 'undefined' || new URLSearchParams(location.search).get('voix') !== '0';

/** Instant, niveau, puis les trois formants : m – a – m – an, et la fin qui monte. */
const SHAPE: readonly (readonly [t: number, level: number, f1: number, f2: number, f3: number])[] = [
  [0, 0.001, 280, 1100, 2500], [0.07, 0.2, 280, 1100, 2500], [0.11, 0.24, 300, 1120, 2500],
  [0.135, 1, 950, 1550, 3100], [0.29, 0.8, 920, 1500, 3050], [0.315, 0.2, 290, 1150, 2500],
  [0.43, 0.2, 290, 1150, 2500], [0.455, 0.95, 780, 1200, 2900], [0.66, 0.75, 850, 1330, 3000],
  [0.84, 0.4, 980, 1600, 3200], [0.95, 0.001, 1000, 1650, 3200],
];
/** Hauteur du filet de voix sous le souffle : elle remonte, c'est une question. */
const PITCH: readonly (readonly [number, number])[] = [[0, 265], [0.15, 305], [0.33, 270], [0.47, 280], [0.7, 320], [0.93, 430]];

const speak = (v: Voice): AudioScheduledSourceNode[] => {
  const breath = v.ctx.createBufferSource();
  breath.buffer = white(v.ctx);
  breath.loop = true;
  const hum = v.ctx.createOscillator();
  hum.type = 'sawtooth';
  const humGain = v.ctx.createGain();
  humGain.gain.value = 0.07;
  hum.connect(humGain);
  for (const [t, hz] of PITCH) hum.frequency.linearRampToValueAtTime(hz, v.t + t);

  const mouth = v.ctx.createGain();
  mouth.gain.setValueAtTime(0.001, v.t);
  for (const [t, level] of SHAPE) mouth.gain.linearRampToValueAtTime(level, v.t + t);
  mouth.connect(v.out);

  [1, 0.62, 0.28].forEach((weight, k) => {
    const formant = v.ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.Q.value = 9 + k * 2;
    for (const row of SHAPE) formant.frequency.linearRampToValueAtTime(row[2 + k]!, v.t + row[0]);
    const gain = v.ctx.createGain();
    gain.gain.value = weight * 4;
    breath.connect(formant);
    humGain.connect(formant);
    formant.connect(gain).connect(mouth);
  });
  for (const source of [breath, hum]) {
    source.start(v.t);
    source.stop(v.t + 1);
  }
  return [breath, hum];
};

/** Toujours au centre, une demi-seconde après le grave, quand il s'est déjà retiré. */
export const whisper = (voices: Voices): boolean =>
  voices.play('whisper', { priority: 2, length: 1.6, send: 0.45, delay: 0.55, gap: 5 }, speak);
