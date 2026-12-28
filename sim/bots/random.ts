// Aléa à graine des robots, distinct de celui du moteur : même graine, même robot.
export interface Random { next: () => number; gauss: () => number }

export const createRandom = (seed: number): Random => {
  let a = seed >>> 0;
  const next = (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  /** Loi normale centrée réduite, approchée par la somme de six tirages. */
  const gauss = (): number => {
    let sum = 0;
    for (let i = 0; i < 6; i++) sum += next();
    return (sum - 3) / Math.SQRT1_2;
  };
  return { next, gauss };
};
