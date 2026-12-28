// Le Prélat de fer : jupe de tôle, cuirasse en corolle, cornes, masse et grand bouclier.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { VIEW } from '../projection.ts';
import { screenAngle } from '../world/pose.ts';
import { corolla, cracks, daze, maceAngle, maceSide } from './prelate-parts.ts';
import { chainPips, hanging, openTimer } from './prelate-stage.ts';
import { HEAD, posture } from './posture.ts';
import type { Figure } from './posture.ts';
import { flare } from './volley.ts';

export const drawPrelate = (p: Painter, f: Figure, frame: Frame): void => {
  const t = frame.tuning;
  const s = posture(f);
  const { e, alpha } = f;
  const open = Math.max(0, f.m.open.x);
  const tint = f.m.flash > 0 ? TONE.ivory : undefined;
  const charging = e.attack === 'charge' && (s.tele || s.act);
  const lean = charging ? (s.tele ? -0.12 * s.progress : 0.22) * s.cx : s.tilt * 0.45;
  const at = (height: number, side = 0): [number, number] =>
    [s.x + Math.sin(lean) * height + side, s.y - Math.cos(lean) * height];

  const shield = (): void => {
    if (open > 0.4 || s.dead) {
      p.sprite('tower', s.x + 62, s.y + 2, { rot: 1.42, sy: 0.6, alpha, tint });
      return;
    }
    const d = e.radius + 2;
    p.sprite('tower', s.x + s.cx * d, s.y - 40 + s.cy * d * VIEW.squash,
      { sx: 0.58 + 0.42 * Math.abs(s.cy), sy: 0.95, rot: lean * 0.6, alpha, tint });
  };
  const mace = (): void => {
    // Au repos la masse pend à l'écart du regard, pour que le heaume et le bouclier restent nets.
    const hand = at(58, maceSide(s) * 46);
    p.sprite('mace', hand[0], hand[1], { rot: maceAngle(f, s, t), alpha, tint });
  };

  const [tx, ty] = at(66);
  // Balayage couronné : la couronne s'allume derrière tout le reste ; au coup, les braises sont parties.
  if (e.attack === 'burst' && s.tele) flare(p, tx, ty, e, frame.state.alma, t.boss.burst, s.progress, f.time);
  if (s.cy < 0) shield();
  if (s.cy < -0.5) mace();
  p.sprite('skirt', s.x, s.y, { rot: lean * 0.35, alpha, tint });
  p.sprite('torso', tx, ty, { rot: lean, alpha, tint });
  if (open <= 0.03) p.sprite('cuirass', tx, ty, { rot: lean, alpha, tint });
  cracks(p, tx, ty, e.hp / e.maxHp);
  // Au dernier tiers, les épaulières tombent aussi et l'armure pend : ce n'est plus la corolle de 3 s.
  const hung = e.stage >= 3;
  for (const side of [-1, 1]) {
    const [x, y] = at(hung ? 74 : 90, side * (36 + open * (hung ? 22 : 14)));
    p.sprite('pauldron', x, y, { rot: side * (hung ? 1.15 : 0.25 + open * 0.5) + lean, alpha, tint });
  }
  if (open > 0.03 && hung) hanging(p, tx, ty, f.time, open, alpha, tint);
  else if (open > 0.03) corolla(p, tx, ty, open, alpha, f.time);
  const [hx, hy] = at(HEAD.prelate);
  if (!hung && e.open > 0 && !s.dead) openTimer(p, hx, hy - 42, Math.min(1, e.open / t.seven.openSteps), alpha);
  p.sprite('horns', hx, hy, { rot: lean, alpha });
  if (!s.away && !s.dead) p.sprite('glass', hx, hy, { rot: lean, sx: 1.56, sy: 0.76, alpha, tint: tint ?? (s.tele || s.act ? TONE.danger : TONE.sun) });
  p.sprite('helm', hx, hy, { rot: lean, alpha });
  if (s.cy >= 0) shield();
  if (s.cy >= -0.5) mace();
  if (e.phase === 'rec' && e.duration >= t.boss.charge.stunned && !s.dead) daze(p, hx, hy - 30, f.time);
  // Aux phases 2 et 3, les charges s'enchaînent : une pointe par course, celle-ci comprise.
  if (charging && e.stage > 1) chainPips(p, hx, hy - 58, screenAngle(e.facing), e.chain + 1);
};
