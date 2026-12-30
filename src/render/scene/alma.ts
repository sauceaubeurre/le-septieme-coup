// Alma : la seule à porter le vermillon. L'écharpe flotte quand la ruée est prête, retombe sinon.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { almaStance } from '../world/pose.ts';
import { LINKS } from '../world/scarf.ts';
import type { World } from '../world/world.ts';
import { shovelFill } from './swing.ts';

const scarf = (p: Painter, world: World, alpha: number): void => {
  const { x, y } = world.scarf;
  for (const [color, edge] of [[TONE.black, 3], [TONE.ivory, 1.7], [TONE.vermilion, 0]] as const) {
    for (let i = 1; i < LINKS; i++) {
      const r = 5 - (i / LINKS) * 2.6;
      p.capsule(x[i - 1]!, y[i - 1]!, x[i]!, y[i]!, r + edge, color, alpha);
    }
  }
};

export const drawAlma = (p: Painter, f: Frame, world: World): void => {
  const a = f.state.alma;
  const s = almaStance(f, world.time);
  // Perdu parce que le train est parti : elle est encore debout.
  const fallen = f.state.status === 'lost' && a.hp <= 0;
  const alpha = 1;
  // Touchée à l'instant : Alma blanchit un dixième de seconde, sauf si les éclairs sont coupés.
  const flash = !fallen && world.guardFlash > 0 ? TONE.ivory : undefined;
  const tilt = fallen ? 1.45 * -s.flip : a.dash > 0 ? a.dashX * 0.34 : 0;
  const squash = 1 - Math.max(-0.08, Math.min(0.16, world.knock.x * 0.55));
  const at = (height: number): [number, number] => [s.x + Math.sin(tilt) * height, s.y - Math.cos(tilt) * height * squash];

  for (const g of world.ghosts) {
    const fade = 0.42 * (1 - g.age / 0.2);
    p.sprite('coat', g.x, g.y, { tint: TONE.vermilion, alpha: fade });
    p.sprite('head', g.x, g.y - 40, { tint: TONE.vermilion, alpha: fade });
  }

  const arm = (): void => {
    if (fallen) return;
    const [sx, sy] = at(31);
    p.sprite('arm', sx + s.flip * 3.5, sy, { rot: s.aim, sy: s.flip, alpha });
  };
  const behind = Math.sin(a.aim) < -0.3;
  // La pelle quitte son dos pendant le coup, et pâlit tant qu'elle recharge.
  const swinging = world.bursts.some((b) => b.kind === 'swing');
  // Pressée trop tôt, elle remue dans son dos sans en sortir.
  if (!swinging) p.sprite('shovel', s.x, s.y, { rot: tilt + world.jolt.x * 0.035, sx: s.flip, alpha: alpha * (shovelFill(f) < 1 ? 0.45 : 1) });
  if (!behind) scarf(p, world, alpha);
  if (behind) arm();
  p.sprite('coat', s.x, s.y, { rot: tilt, sy: squash, alpha, tint: flash });
  const [hx, hy] = at(40);
  p.sprite('head', hx, hy, { rot: tilt * 0.8, alpha, tint: flash });
  if (behind) scarf(p, world, alpha);
  else arm();
  // Le nœud de l'écharpe reste visible devant la gorge.
  const [nx, ny] = at(37);
  p.capsule(nx - 3.5, ny, nx + 3.5, ny, 3.6, TONE.ivory, alpha);
  p.capsule(nx - 3.5, ny, nx + 3.5, ny, 2.4, TONE.vermilion, alpha);
};
