// Les fils de l'aperçu : ivoire cerné de noir, chevrons qui rentrent, plus épais là où le plomb est blanc.
import type { Thread } from '../../core/index.ts';
import { dist } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { toView, VIEW } from '../projection.ts';
import { almaAt } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { ASH, cased } from './marks.ts';

/** Aucun trait à moins de 48 px d'Alma : on la voit toujours. */
const CLEAR = 48;

const thread = (p: Painter, f: Frame, t: Thread, time: number, thick: number): void => {
  const alma = almaAt(f);
  const d = dist(t.x, t.y, alma.x, alma.y);
  if (d <= CLEAR + 6) return;
  const at = (r: number): [number, number] => toView(alma.x + ((t.x - alma.x) / d) * r, alma.y + ((t.y - alma.y) / d) * r);
  const [bx, by] = at(d);
  const [ex, ey] = at(CLEAR);
  const alpha = t.hits.length > 0 ? 1 : 0.35;
  // Éteint par l'encens : un fil terne en points, qu'on ne confond pas avec les tirets du plomb froid.
  if (f.state.balls.some((b) => b.id === t.ball && b.doused)) {
    for (let r = CLEAR; r < d; r += 14 * thick) {
      p.arc(...at(r), 0, 3.9 * thick, TONE.black, alpha);
      p.arc(...at(r), 0, 2.3 * thick, ASH, alpha);
    }
    return;
  }
  if (t.cold) {
    for (let r = CLEAR; r < d; r += 19) cased(p, ...at(r), ...at(Math.min(d, r + 8)), 2.4 * thick, TONE.ivory, alpha, 1.6 * thick);
    return;
  }
  cased(p, bx, by, ex, ey, 3 * thick, TONE.ivory, alpha, 2 * thick);
  const hot = t.heat === 'white' ? Math.min(d, f.tuning.heat.whiteRadius + 16) : 0;
  if (hot > CLEAR) cased(p, ...at(hot), ex, ey, 5 * thick, TONE.ivory, alpha, 1.6 * thick);
  const length = Math.hypot(ex - bx, ey - by) || 1;
  const ux = (ex - bx) / length;
  const uy = (ey - by) / length;
  for (let r = d - ((time * 120) % 56) - 8; r > CLEAR + 30; r -= 56) {
    const [x, y] = at(r);
    const wide = r < hot ? 7.5 : 6;
    for (const side of [-1, 1]) {
      const tx = x - ux * 6 - uy * wide * side;
      const ty = y - uy * 6 + ux * wide * side;
      cased(p, x, y, tx, ty, 2 * thick, TONE.ivory, alpha, 1.3 * thick);
    }
  }
};

/** Un retour pris de face ne fait presque rien : une croix le dit sur le bouclier. */
const blocked = (p: Painter, f: Frame): void => {
  const marked = new Set<number>();
  for (const t of f.preview?.threads ?? []) {
    for (const h of t.hits) {
      if (h.side !== 'front' || marked.has(h.enemy)) continue;
      marked.add(h.enemy);
      const e = f.state.enemies.find((x) => x.id === h.enemy);
      if (!e) continue;
      const r = e.radius + 12;
      const [x, y] = toView(e.x + Math.cos(e.facing) * r, e.y + Math.sin(e.facing) * r);
      cased(p, x - 7, y - 13, x + 7, y + 1, 3, TONE.ivory, 1, 2.2);
      cased(p, x + 7, y - 13, x - 7, y + 1, 3, TONE.ivory, 1, 2.2);
    }
  }
};

export const drawThreads = (p: Painter, f: Frame, world: World, thick: number): void => {
  if (!f.preview) return;
  const alma = almaAt(f);
  const [ax, ay] = toView(alma.x, alma.y);
  // Le cercle du plomb blanc : plus on est près, plus les retours frappent fort.
  const r = f.tuning.heat.whiteRadius;
  for (let i = 0; i < 36; i++) {
    p.arc(ax, ay, r, r + 2, TONE.ivory, 0.34, { mid: (i / 36) * Math.PI * 2, half: 0.045, squash: VIEW.squash });
  }
  const order = [...f.preview.threads].sort((a, b) => Math.min(1, a.hits.length) - Math.min(1, b.hits.length));
  for (const t of order) thread(p, f, t, world.time, thick);
  blocked(p, f);
};
