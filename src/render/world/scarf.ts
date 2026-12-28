// L'écharpe d'Alma : une chaîne amortie. Elle flotte quand la ruée est prête, retombe sinon.
export const LINKS = 12;
const LENGTH = 5.2;

export interface Wind { x: number; y: number; ready: boolean; time: number }

export const createScarf = () => {
  const x = new Float32Array(LINKS);
  const y = new Float32Array(LINKS);
  const px = new Float32Array(LINKS);
  const py = new Float32Array(LINKS);
  let fresh = true;

  return {
    x,
    y,
    reset(): void { fresh = true; },
    /** Un pas de 1/240 s. (ax, ay) : le nœud à la nuque. */
    step(ax: number, ay: number, wind: Wind): void {
      if (fresh) {
        for (let i = 0; i < LINKS; i++) { x[i] = px[i] = ax - i * LENGTH; y[i] = py[i] = ay; }
        fresh = false;
      }
      x[0] = ax;
      y[0] = ay;
      for (let i = 1; i < LINKS; i++) {
        const vx = (x[i]! - px[i]!) * 0.965;
        const vy = (y[i]! - py[i]!) * 0.965;
        px[i] = x[i]!;
        py[i] = y[i]!;
        const wave = wind.ready ? Math.sin(wind.time * 10 - i * 0.7) * 0.03 : 0;
        x[i] = x[i]! + vx + wind.x * 0.02;
        y[i] = y[i]! + vy + wave + (wind.ready ? wind.y * 0.02 + 0.006 : 0.09);
      }
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 1; i < LINKS; i++) {
          const dx = x[i]! - x[i - 1]!;
          const dy = y[i]! - y[i - 1]!;
          const d = Math.hypot(dx, dy) || 1;
          x[i] = x[i - 1]! + (dx / d) * LENGTH;
          y[i] = y[i - 1]! + (dy / d) * LENGTH;
        }
      }
    },
  };
};
export type Scarf = ReturnType<typeof createScarf>;
