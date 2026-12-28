// Le GDD parle en millisecondes et en px/s ; le moteur compte en pas et en px par pas.
export const STEPS_PER_SECOND = 60;
export const ms = (v: number): number => Math.round((v * STEPS_PER_SECOND) / 1000);
export const perSecond = (v: number): number => v / STEPS_PER_SECOND;
export const deg = (v: number): number => (v * Math.PI) / 180;
