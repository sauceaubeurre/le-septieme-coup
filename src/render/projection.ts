// La vue de trois quarts haut (GDD § 5) : le sol est écrasé à 75 %, le ciel occupe le haut.
// Toutes les distances du moteur sont au sol, avant écrasement.
export const VIEW = { width: 1280, height: 720, sky: 180, squash: 0.75 } as const;

export const toView = (x: number, y: number): [number, number] => [x, VIEW.sky + y * VIEW.squash];
export const toWorld = (vx: number, vy: number): [number, number] => [vx, (vy - VIEW.sky) / VIEW.squash];

/** L'angle au sol qui fait passer le tir par le point visé à l'écran (`vx`, `vy` en px de vue), depuis les pieds. */
export const aimAngle = (from: { x: number; y: number }, vx: number, vy: number): number => {
  const [x, y] = toWorld(vx, vy);
  return Math.atan2(y - from.y, x - from.x);
};

/** La même chose pour un stick : la direction poussée est celle qu'on voit, sol écrasé compris. */
export const stickAngle = (x: number, y: number): number => Math.atan2(y / VIEW.squash, x);

/** Place la vue 16:9 dans une fenêtre, avec des bandes. */
export const fit = (width: number, height: number): { scale: number; x: number; y: number } => {
  const scale = Math.min(width / VIEW.width, height / VIEW.height);
  return { scale, x: (width - VIEW.width * scale) / 2, y: (height - VIEW.height * scale) / 2 };
};
