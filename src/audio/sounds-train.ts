// Le départ du train (GDD § 4) : deux longs coups de sifflet quand il s'ébranle, deux brefs rappels, puis un
// sifflet qui s'éloigne. La cloche de la locomotive et ses coups de vapeur sont dans la musique (music.ts).
import { steamWhistle } from './sounds-moments.ts';
import type { Voices } from './voices.ts';

export const createTrainSounds = (voices: Voices) => ({
  departing(): void {
    voices.play('departing', { priority: 3, length: 4.1, pan: -0.5, send: 0.45 }, (v) => [
      ...steamWhistle(v, { hold: 1.2, level: 0.22 }),
      ...steamWhistle({ ...v, t: v.t + 1.95 }, { hold: 1.5, level: 0.22 }),
    ]);
  },
  /** À 10 s puis à 5 s du départ : « tut-tut ». */
  toot(): void {
    voices.play('toot', { priority: 3, length: 1.4, pan: -0.2, send: 0.4 }, (v) => [
      ...steamWhistle(v, { hold: 0.2, level: 0.13 }),
      ...steamWhistle({ ...v, t: v.t + 0.46 }, { hold: 0.34, level: 0.15 }),
    ]);
  },
  /** Parti : au loin, à droite, et la note qui retombe. */
  departed(): void {
    voices.play('departed', { priority: 3, length: 3.2, pan: 0.7, send: 0.9 }, (v) =>
      steamWhistle(v, { hold: 1.7, level: 0.11, cutoff: 820, fall: 0.9 }));
  },
});
export type TrainSounds = ReturnType<typeof createTrainSounds>;
