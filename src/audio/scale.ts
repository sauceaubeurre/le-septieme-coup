// Ré mineur pentatonique : quoi que fasse la salve, rien ne sonne faux.
export const hz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

export const NOTE = {
  d2: hz(38), a2: hz(45), d3: hz(50), f3: hz(53), a3: hz(57), c4: hz(60),
  d4: hz(62), f4: hz(65), a4: hz(69), d5: hz(74), f5: hz(77), a5: hz(81), d6: hz(86),
} as const;

/** Les six crans, montants : ré, fa, sol, la, do, ré. */
export const LADDER = [62, 65, 67, 69, 72, 74].map(hz);

/** La corde de l'aperçu : un ton de plus par cran attendu (GDD § 12), l'octave au sixième. */
export const STRING = [0, 1, 2, 3, 4, 5, 6].map((n) => hz(50 + 2 * n));
