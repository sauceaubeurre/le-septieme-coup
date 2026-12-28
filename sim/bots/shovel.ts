// Le coup de pelle, avec le temps de réaction et l'erreur du robot : la braise qui arrive d'abord,
// puis le coup qui s'annonce à portée, puis ce qui traîne à portée. Rend la visée, ou null.
import { angleDiff, dist } from '../../src/core/index.ts';
import type { Card, Enemy, GameState, Tuning } from '../../src/core/index.ts';
import { sideOf } from '../../src/core/hit.ts';
import { seenEmbers } from './embers.ts';
import type { Memory } from './memory.ts';
import type { Profile } from './profiles.ts';

type Swing = Extract<Card['effect'], { kind: 'swing' }>;

const towards = (s: GameState, x: number, y: number): number => Math.atan2(y - s.alma.y, x - s.alma.x);

/** La braise qui sera dans l'arc à ce pas ; vers le Thuriféraire s'il est à moins de 50° d'elle. */
const ember = (s: GameState, t: Tuning, p: Profile, m: Memory, fx: Swing, live: Enemy[]): number | null => {
  const a = s.alma;
  for (const b of seenEmbers(s, p, m)) {
    const d = dist(a.x, a.y, b.x, b.y);
    const closing = (a.x - b.x) * b.vx + (a.y - b.y) * b.vy > 0;
    if (!closing || d > fx.range + t.thurifer.radius - 6) continue;
    const to = towards(s, b.x, b.y);
    const owner = live.find((e) => e.kind === 'thurifer' && Math.abs(angleDiff(towards(s, e.x, e.y), to)) < 0.87);
    return owner ? towards(s, owner.x, owner.y) : to;
  }
  return null;
};

export const swingAim = (s: GameState, t: Tuning, p: Profile, m: Memory, live: Enemy[]): number | null => {
  const card = t.cards.find((c) => c.effect.kind === 'swing');
  if (!p.shovel || !card || (s.cards[card.id]?.wait ?? 0) > 1) return null;
  const fx = card.effect as Swing;
  const a = s.alma;
  const near = (e: Enemy): boolean => dist(a.x, a.y, e.x, e.y) <= fx.range + e.radius - 6;
  for (const e of live) {
    if (!near(e)) m.inReach.delete(e.id);
    else if (!m.inReach.has(e.id)) m.inReach.set(e.id, s.clock);
  }
  const reacting = Math.min(p.reaction, 1e6);
  let aim = ember(s, t, p, m, fx, live);
  // Couper un coup annoncé, ou la cloche. Un gros ne s'étourdit pas, le Prélat non plus.
  if (aim === null) {
    const cut = live.find((e) => near(e) && e.phase === 'tele' && e.time >= reacting && !m.missed.has(e.id)
      && e.kind !== 'prelate' && e.kind !== 'shield');
    // Sinon, le plus proche qui traîne là depuis son temps de réaction, hors face d'un bouclier.
    const ripe = cut ?? live
      .filter((e) => near(e) && s.clock - (m.inReach.get(e.id) ?? s.clock) >= reacting && sideOf(e, a.x, a.y, t) !== 'front')
      .sort((p1, p2) => dist(a.x, a.y, p1.x, p1.y) - dist(a.x, a.y, p2.x, p2.y))[0];
    if (ripe) aim = towards(s, ripe.x, ripe.y);
  }
  return aim === null ? null : aim + m.rng.gauss() * p.aimError;
};
