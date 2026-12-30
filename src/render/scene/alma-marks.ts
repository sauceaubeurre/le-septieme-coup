// Ne jamais perdre Alma : sa visée, ses chambres à ses pieds, et un repère quand la foule la cache.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import { almaAt, almaStance } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { drawPips } from './cylinder.ts';
import { drawGuard } from './guard.ts';
import { cased } from './marks.ts';
import { HEAD } from './posture.ts';
import type { Figure } from './posture.ts';
import { drawShovelHint } from './swing.ts';

/** Demi-largeur dessinée, plus large que le cercle au sol : boucliers, cloche, encensoir et épaulières compris. */
const HALF = { penitent: 26, shield: 32, duelist: 28, ringer: 40, thurifer: 34, prelate: 82 } as const;

const hidden = (figures: readonly Figure[], x: number, y: number): boolean =>
  figures.some((f) => f.e.hp > 0 && f.y > y && Math.abs(f.x - x) < HALF[f.e.kind]
    && f.y - y < HEAD[f.e.kind] + (f.e.kind === 'ringer' ? 40 : 16));

export const drawAlmaMarks = (p: Painter, f: Frame, world: World, figures: readonly Figure[]): void => {
  const s = almaStance(f, world.time);
  const at = almaAt(f);
  const aim = f.state.alma.aim;
  if (f.state.status !== 'play') return;

  // La visée : une pointe posée au sol, hors du cercle des 48 px.
  const tip = toView(at.x + Math.cos(aim) * 62, at.y + Math.sin(aim) * 62);
  for (const side of [-1, 1]) {
    const back = toView(at.x + Math.cos(aim + side * 0.14) * 52, at.y + Math.sin(aim + side * 0.14) * 52);
    cased(p, tip[0], tip[1], back[0], back[1], 2.2, TONE.ivory, 0.75, 1.4);
  }
  drawGuard(p, f, s.x, s.y);
  drawPips(p, f, s.x, s.ground);
  drawShovelHint(p, f, world, s.x, s.ground);

  if (!hidden(figures, s.x, s.ground)) return;
  p.arc(s.x, s.ground, 12, 15.5, TONE.black, 0.9, { squash: VIEW.squash });
  p.arc(s.x, s.ground, 13, 14.8, TONE.ivory, 1, { squash: VIEW.squash });
  const bounce = Math.sin(world.time * 7) * 2;
  const top = s.y - 70 + bounce;
  cased(p, s.x - 8, top - 8, s.x, top, 3, TONE.ivory);
  cased(p, s.x + 8, top - 8, s.x, top, 3, TONE.ivory);
};
