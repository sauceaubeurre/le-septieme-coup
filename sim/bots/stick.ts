// « Collé au Prélat » : rester dans le trou de la volte et hors du balayage, en allant d'un bord à l'autre
// de son dos pour rougir les balles. Sous 25 px de son centre, l'onde part trop loin pour toucher.
import { angleDiff, clamp, dist } from '../../src/core/index.ts';
import type { Enemy } from '../../src/core/index.ts';
import type { Goal, Scene } from './move.ts';

/** Sous les 70 px de la volte. */
const RIM = 64;
/** 55 degrés de part et d'autre du plein dos : hors du balayage, et deux bords distants de plus de 96 px. */
const ARC = 0.96;
const CORE = 20;
/** Sur le flanc, mesuré depuis son dos : 105 degrés de son regard, ni balayé ni « dans le dos ». */
const FLANK = (75 * Math.PI) / 180;

const spot = ({ t }: Scene, boss: Enemy, r: number, off: number): Goal => {
  const angle = boss.facing + Math.PI + off;
  return {
    x: clamp(boss.x + Math.cos(angle) * r, 16, t.arena.width - 16),
    y: clamp(boss.y + Math.sin(angle) * r, 16, t.arena.height - 16),
    dash: null,
  };
};

/** Angle depuis le regard : dans le dos, sorti devant dès 30 pas comptés, jamais quand le balayage tombe. */
const dance = ({ p }: Scene, boss: Enemy): number => {
  const tele = boss.attack === 'sweep' && boss.phase === 'tele';
  const act = boss.attack === 'sweep' && boss.phase === 'act';
  const striking = act || (tele && boss.time > boss.duration - 14);
  const deg = boss.behind > 30 && !striking ? 75 : act || (tele && boss.time >= p.reaction) ? 150 : 135;
  return (deg * Math.PI) / 180;
};

/** Une onde que le robot a vue venir : il se loge au centre. */
const waveSeen = ({ p, m }: Scene, boss: Enemy): boolean => boss.attack === 'wave'
  && (boss.phase === 'act' || (boss.phase === 'tele' && boss.time >= p.reaction && !m.missed.has(boss.id)));

export const stickGoal = (sc: Scene, boss: Enemy): Goal => {
  const { s, p, m, chambers } = sc;
  if (p.flank) {
    const off = angleDiff(Math.atan2(s.alma.y - boss.y, s.alma.x - boss.x), boss.facing + Math.PI);
    const back = p.dance ? Math.PI - dance(sc, boss) : FLANK;
    return spot(sc, boss, CORE - 2, off >= 0 ? back : -back);
  }
  if (p.nest || waveSeen(sc, boss)) return spot(sc, boss, CORE, 0);
  // Barillet vide, on passe sur l'autre bord ; le rappel change `m.side`, et l'on y reste.
  const side = chambers === 0 && !s.salvo ? -m.side : m.side;
  return spot(sc, boss, RIM, side * ARC);
};

/** Le placement ordinaire, ramené sur le flanc : entre le bord du balayage (90°) et celui du « dos » (120°). */
export const flankBand = (sc: Scene, boss: Enemy, g: Goal): Goal => {
  const { t } = sc;
  const rel = angleDiff(Math.atan2(g.y - boss.y, g.x - boss.x), boss.facing);
  const angle = boss.facing + (rel < 0 ? -1 : 1) * (sc.p.dance ? dance(sc, boss) : clamp(Math.abs(rel), 1.75, 2));
  const r = clamp(dist(boss.x, boss.y, g.x, g.y), 70, 200);
  return {
    x: clamp(boss.x + Math.cos(angle) * r, 20, t.arena.width - 20),
    y: clamp(boss.y + Math.sin(angle) * r, 20, t.arena.height - 20),
    dash: g.dash,
  };
};

/** Arrivée sur l'autre bord : les balles sont rouges et reviennent à travers lui. */
export const lodged = (sc: Scene, boss: Enemy): boolean => {
  const goal = stickGoal(sc, boss);
  return dist(sc.s.alma.x, sc.s.alma.y, goal.x, goal.y) < 9;
};
