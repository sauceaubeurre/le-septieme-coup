// L'horizon, derrière le train : rien n'y porte d'information, et rien n'y est plus clair que le soleil.
import type { Painter } from '../painter.ts';
import type { World } from '../world/world.ts';

const HORIZON = 180;
/** Posés sur les mesas du shader de sol (sommets à 106, 122 et 134). */
const CHAPEL = { x: 1196, y: 108 } as const;
const PUMP = { x: 757, y: 135 } as const;

export const drawScenery = (p: Painter, world: World): void => {
  const t = world.calm() ? 0 : world.time;
  p.sprite('waterTower', 372, HORIZON);
  p.sprite('graveyard', 455, 123);
  p.sprite('graveyard', 1124, 107, { sx: -0.82, sy: 0.82 });
  p.sprite('chapel', CHAPEL.x, CHAPEL.y);
  p.sprite('windmast', PUMP.x, PUMP.y);
  p.sprite('windwheel', PUMP.x - 0.5, PUMP.y - 52, { rot: t * 0.9 });
  // Trois corbeaux tournent au-dessus de la chapelle ; un battement d'ailes, pas plus.
  for (let i = 0; i < 3; i++) {
    const a = t * 0.21 + i * 2.2;
    const x = 1040 + Math.cos(a) * (62 + i * 17);
    const y = 46 + i * 9 + Math.sin(a) * 12;
    p.sprite('crow', x, y, { sx: 1 - i * 0.14, sy: (1 - i * 0.14) * (0.35 + 0.65 * Math.sin(t * 5.5 + i * 2.4)) });
  }
};
