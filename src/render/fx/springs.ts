// Ressorts amortis intégrés à pas fixe : le même mouvement à 60 comme à 144 Hz.
export const STEP = 1 / 240;

export interface Spring { x: number; v: number; target: number }

export const spring = (x = 0): Spring => ({ x, v: 0, target: x });

export const advance = (s: Spring, stiffness: number, damping: number): void => {
  s.v += ((s.target - s.x) * stiffness - s.v * damping) * STEP;
  s.x += s.v * STEP;
};

/** Combien de pas fixes tiennent dans le temps écoulé ; le reste est gardé pour la suite. */
export const createStepper = () => {
  let rest = 0;
  return (dt: number): number => {
    rest += Math.min(dt, 0.1);
    const count = Math.floor(rest / STEP);
    rest -= count * STEP;
    return count;
  };
};

/** Un tirage reproductible pour le décor : les captures sont les mêmes d'une fois sur l'autre. */
export const createRandom = (seed = 7) => {
  let a = seed >>> 0;
  return (): number => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
