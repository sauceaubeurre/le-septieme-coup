// La protection après un coup : un contour ivoire autour d'Alma qui se résorbe exactement avec le temps restant.
// Il n'a ni la forme du liseré de l'écharpe ni les images rémanentes de la ruée, et il ne clignote pas.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';

export const drawGuard = (p: Painter, f: Frame, x: number, y: number): void => {
  const left = f.state.alma.hurtInvuln;
  if (left <= 0) return;
  const total = Math.max(1, f.tuning.alma.hurtInvuln);
  // L'arc part du haut, et se vide des deux côtés à la fois.
  const half = Math.PI * Math.min(1, left / total);
  const o = { mid: -Math.PI / 2, half };
  const cy = y - 28;
  p.arc(x, cy, 44, 53, TONE.black, 0.85, o);
  p.arc(x, cy, 46, 51, TONE.ivory, 1, o);
  p.arc(x, cy, 51, 57, TONE.ivory, 0.22, o);
};
