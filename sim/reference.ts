// Les chiffres du calcul jetable (GDD § 2), pour repérer un écart du vrai moteur.
export const REFERENCE: Record<string, { wins: number; seconds: number | null }> = {
  idle: { wins: 0, seconds: null },
  panic: { wins: 0, seconds: null },
  standStill: { wins: 0, seconds: null },
  singleShot: { wins: 0, seconds: null },
  backpedal: { wins: 0, seconds: null },
  novice: { wins: 4.5, seconds: 102 },
  halfSalvo: { wins: 14, seconds: 95 },
  spinBurst: { wins: 17, seconds: 196 },
  circle: { wins: 20, seconds: 202 },
  shieldBurst: { wins: 21, seconds: 81 },
  through: { wins: 46, seconds: 68 },
  distant: { wins: 81, seconds: 84 },
  average: { wins: 80, seconds: 72 },
  expert: { wins: 100, seconds: 70 },
};
