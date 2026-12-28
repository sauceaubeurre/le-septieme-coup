// Le cercueil des vies : un clou par coup reçu. Un frôlement ébranle le dernier, le troisième l'arrache.
import type { Card } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import type { World } from '../world/world.ts';
import type { HudSpot } from './hud.ts';

const GAP = 33;

/** Le clou ébranlé : de 0 (tenu) à 1 (presque arraché), et le nombre de frôlements qu'il faut. */
const shaken = (f: Frame): { card: Card | undefined; charge: number; of: number } => {
  const card = f.tuning.cards.find((c) => c.effect.kind === 'nail');
  const of = card?.effect.kind === 'nail' ? card.effect.charges : 1;
  return { card, charge: card ? (f.state.cards[card.id]?.charge ?? 0) : 0, of };
};

/** Une tête de clou ronde, sa croix gravée selon `turn`. */
const head = (p: Painter, x: number, y: number, k: number, turn: number, alpha: number): void => {
  p.arc(x + 1.5 * k, y + 2 * k, 0, 10 * k, TONE.black, 0.9 * alpha);
  p.arc(x, y, 0, 9.4 * k, TONE.ivory, alpha);
  for (const a of [turn, turn + Math.PI / 2]) {
    const [dx, dy] = [Math.cos(a) * 6 * k, Math.sin(a) * 6 * k];
    p.capsule(x - dx, y - dy, x + dx, y + dy, 1.3 * k, TONE.black, alpha);
  }
};

export const drawCoffin = (p: Painter, f: Frame, world: World, s: HudSpot): void => {
  const pt = (...xy: number[]): number[] => xy.map((v, i) => (i % 2 === 0 ? s.x + v * s.k : s.y + v * s.k));
  const max = f.tuning.alma.hp;
  const planted = max - Math.max(0, f.state.alma.hp);
  const shut = f.state.alma.hp <= 0;
  p.poly(pt(-5, -11, 33, -28, 216, -17, 216, 17, 33, 28, -5, 11), TONE.black, s.alpha);
  p.poly(pt(-2, -9, 34, -25, 213, -14, 213, 14, 34, 25, -2, 9), TONE.ivory, s.alpha);
  p.poly(pt(1, -7.5, 35, -22, 210, -12, 210, 12, 35, 22, 1, 7.5), TONE.black, s.alpha);
  // La croix du couvercle : gravée tant qu'Alma vit, franche quand la boîte est fermée.
  const weight = (shut ? 3.6 : 1.3) * s.k;
  const faint = (shut ? 1 : 0.3) * s.alpha;
  p.capsule(s.x + 22 * s.k, s.y, s.x + 204 * s.k, s.y, weight, TONE.ivory, faint);
  p.capsule(s.x + 55 * s.k, s.y - 18 * s.k, s.x + 55 * s.k, s.y + 18 * s.k, weight, TONE.ivory, faint);
  const gap = Math.min(GAP, 170 / Math.max(1, max));
  const slot = (i: number): number => s.x + (38 + i * gap) * s.k;
  const loose = shaken(f);
  for (let i = 0; i < max; i++) {
    const x = slot(i);
    if (i >= planted) {
      p.arc(x, s.y, 3.6 * s.k, 5.2 * s.k, TONE.ivory, 0.42 * s.alpha);
      continue;
    }
    // Le dernier clou planté se soulève et se tord à mesure des frôlements ; trois points disent combien.
    const rock = i === planted - 1 ? loose.charge : 0;
    const lift = Math.max(-0.2, world.nails[i]?.x ?? 0) * 34 + (rock / loose.of) * 11 + (rock ? world.loose.x * 4 : 0);
    const y = s.y - lift * s.k;
    if (rock) p.capsule(x, y + 6 * s.k, x, s.y + 8 * s.k, 2 * s.k, TONE.ivory, s.alpha);
    head(p, x, y, s.k, 0.6 + i * 1.3 + rock * 0.5 + (rock ? world.loose.x * 0.6 : 0), s.alpha);
    if (!rock) continue;
    for (let k = 0; k < loose.of; k++) {
      p.arc(x + (k - (loose.of - 1) / 2) * 7 * s.k, s.y + 16.5 * s.k, 0, 2.6 * s.k, TONE.ivory, (k < rock ? 1 : 0.3) * s.alpha);
    }
  }
  // Le clou arraché s'envole hors de la boîte en tournoyant.
  for (const b of world.bursts) {
    if (b.kind !== 'pulled') continue;
    const k = b.age / b.life;
    const x = slot(b.x);
    const y = s.y - 52 * s.k * (1 - (1 - k) * (1 - k));
    head(p, x, y, s.k * (1 + k * 0.3), 0.6 + k * 12, (1 - k * k) * s.alpha);
    p.arc(x, s.y, (8 + 20 * k) * s.k, (10.5 + 20 * k) * s.k, TONE.ivory, (1 - k) * s.alpha);
  }
};
