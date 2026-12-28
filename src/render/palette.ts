// Les encres du GDD § 5 et § 11. Le vert-de-gris ne sert qu'au danger, le vermillon qu'à Alma.
export const INK = {
  ivory: '#fff1d6',
  black: '#12080c',
  danger: '#58d6c0',
  sun: '#f4a340',
  vermilion: '#e8502a',
} as const;

export const GROUND = { croixBasse: '#a8432c', blancsel: '#80662e', terminus: '#3d6c8e' } as const;

export type RGB = readonly [number, number, number];

const rgb = (hex: string): RGB => [
  parseInt(hex.slice(1, 3), 16) / 255,
  parseInt(hex.slice(3, 5), 16) / 255,
  parseInt(hex.slice(5, 7), 16) / 255,
];

export const mix = (a: RGB, b: RGB, k: number): RGB => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
];

export const css = (c: RGB, alpha = 1): string =>
  `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${alpha})`;

const ivory = rgb(INK.ivory);
const black = rgb(INK.black);
const sun = rgb(INK.sun);
const brick = rgb(GROUND.croixBasse);

/** Les encres en triplets, et quelques tons obtenus en les mélangeant (jamais de septième encre). */
export const TONE = {
  ivory,
  black,
  sun,
  danger: rgb(INK.danger),
  vermilion: rgb(INK.vermilion),
  ground: brick,
  /** Cuivre des traînées : le soleil posé sur la brique. */
  copper: mix(sun, brick, 0.35),
  /** Bois du quai arraché par le plomb. */
  wood: mix(brick, black, 0.45),
  /** Plomb froid : noir cassé d'ivoire. */
  lead: mix(black, ivory, 0.22),
  dust: mix(brick, ivory, 0.35),
  dim: mix(ivory, brick, 0.55),
} as const;
