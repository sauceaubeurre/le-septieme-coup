// Le train du fond : la locomotive et ses deux voitures. Les roues tournent avec le chemin fait, la bielle les
// lie, le fanal de queue s'éloigne le dernier : on le voit partir, pas seulement glisser.
import type { Painter } from '../painter.ts';
import { mix, TONE } from '../palette.ts';
import { HOME, trainX } from '../world/train.ts';
import type { World } from '../world/world.ts';
import { cased } from './marks.ts';

const RAIL = 181;
/** Les roues sous chaque pivot (abscisse, rayon) : les mêmes points que dans les pièces. */
const LOCO = [[-230, 9], [-190, 15], [-146, 15], [-102, 15], [-58, 9], [-32, 9]] as const;
const COACH = [[-114, 7], [-94, 7], [-40, 7], [-20, 7]] as const;
const COACHES = [-250, -390] as const;
const DRIVERS = [-190, -102] as const;
const SPOKE = mix(TONE.black, TONE.ground, 0.52);

/** Un moyeu plein et deux rayons sombres : la croix tourne sans se prendre pour un signe. */
const wheel = (p: Painter, x: number, r: number, turn: number): void => {
  const y = RAIL - r;
  p.arc(x, y, 0, r - 2.4, TONE.black);
  for (const a of [turn, turn + Math.PI / 2]) {
    const [dx, dy] = [Math.cos(a) * (r - 4), Math.sin(a) * (r - 4)];
    p.capsule(x - dx, y - dy, x + dx, y + dy, 0.8, SPOKE);
  }
};

/** La bielle des grandes roues : elle monte et descend à chaque tour. */
const rod = (p: Painter, x: number, turn: number): void => {
  const [dx, dy] = [Math.cos(turn) * 7, Math.sin(turn) * 7];
  const y = RAIL - 15 + dy;
  cased(p, x + DRIVERS[0] + dx, y, x + DRIVERS[1] + dx, y, 3, TONE.dim, 1, 1.4);
  for (const at of [DRIVERS[0], -146, DRIVERS[1]]) p.arc(x + at + dx, y, 0, 2.6, TONE.ivory);
};

/** Trois traits qui jaillissent du dôme : le sifflet, sans le son. */
const hoots = (p: Painter, world: World, x: number): void => {
  for (const b of world.bursts) {
    if (b.kind !== 'hoot') continue;
    const k = b.age / b.life;
    const alpha = Math.min(1, (1 - k) * 2);
    for (let i = -1; i <= 1; i++) {
      const a = -Math.PI / 2 + i * 0.62;
      const near = 20 + 26 * k + (i === 0 ? 4 : 0);
      const far = near + 17;
      cased(p, x + Math.cos(a) * near, 114 + Math.sin(a) * near, x + Math.cos(a) * far, 114 + Math.sin(a) * far, 3.6, TONE.ivory, alpha, 1.6);
    }
  }
};

export const drawTrain = (p: Painter, world: World): void => {
  const x = trainX(world);
  const travel = x - HOME;
  p.sprite('loco', x, RAIL);
  for (const [at, r] of LOCO) wheel(p, x + at, r, travel / r);
  rod(p, x, travel / 15);
  for (const car of COACHES) {
    p.sprite('coach', x + car, RAIL);
    for (const [at, r] of COACH) wheel(p, x + car + at, r, travel / r);
  }
  // Le fanal de queue : le dernier à sortir.
  const tail = x + COACHES[1] - 135;
  p.arc(tail, RAIL - 34, 0, 6.5, TONE.black);
  p.arc(tail, RAIL - 34, 0, 4, TONE.sun);
  hoots(p, world, x - 108);
};
