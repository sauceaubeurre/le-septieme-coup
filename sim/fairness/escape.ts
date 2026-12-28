// Contre-épreuve : le moteur est rejoué avec d'autres gestes, pour savoir s'il existait une sortie.
import { step, TAU } from '../../src/core/index.ts';
import type { GameState, Input, Tuning } from '../../src/core/index.ts';

export interface Moment { state: GameState; input: Input }
/** `ring[pas % ring.length]` : l'état à ce pas et l'entrée qui lui a été appliquée. */
export interface Replay { ring: readonly (Moment | undefined)[]; hit: number; t: Tuning }
export type Way = 'move' | 'swing' | null;

type Dir = readonly [number, number];
interface Plan { first: Dir; then: Dir; turnAt: number; dashAt: number; swingAt?: number; at?: 'ember' | 'foe' }

const STILL: Dir = [0, 0];
const DIRS: readonly Dir[] = Array.from({ length: 16 }, (_, i) => [Math.cos((i * TAU) / 16), Math.sin((i * TAU) / 16)]);
const ALL: readonly Dir[] = [STILL, ...DIRS];
const AFTER = 30;

/** Vers la braise la plus proche, ou vers l'attaquant le plus proche. */
const aimAt = (s: GameState, what: 'ember' | 'foe'): number => {
  const a = s.alma;
  const list = what === 'ember' ? s.embers.filter((m) => !m.returned)
    : s.enemies.filter((e) => e.phase === 'tele' || e.phase === 'act');
  const d = (p: { x: number; y: number }): number => Math.hypot(p.x - a.x, p.y - a.y);
  const near = list.slice().sort((p, q) => d(p) - d(q))[0];
  return near ? Math.atan2(near.y - a.y, near.x - a.x) : a.aim;
};

const survives = ({ ring, hit, t }: Replay, from: number, plan: Plan): boolean => {
  const size = ring.length;
  let s = ring[from % size]!.state;
  const held = { ...ring[(hit - 1) % size]!.input, dash: false, recall: false, shovel: false };
  // Un coup peut attendre (GDD § 9) : la fenêtre s'allonge d'autant, sinon le repousser passerait pour l'esquiver.
  let end = hit + AFTER;
  for (let i = from; i < end; i++) {
    const base = i < hit ? ring[i % size]!.input : held;
    const [moveX, moveY] = i >= plan.turnAt ? plan.then : plan.first;
    const swing = i === plan.swingAt;
    const r = step(s, {
      ...base, moveX, moveY, dash: i === plan.dashAt,
      shovel: base.shovel || swing, aim: swing ? aimAt(s, plan.at!) : base.aim,
    }, t);
    if (r.events.some((e) => e.type === 'hurt')) return false;
    if (r.state.status !== 'play') return true;
    end += r.events.reduce((most, e) => (e.type === 'wait' ? Math.max(most, e.steps) : most), 0);
    s = r.state;
  }
  return true;
};

/** Du plus simple au plus recherché : marcher, ruer, changer de direction, marcher puis ruer. La ruée peut
 * partir après l'instant du coup d'origine : qui s'est écartée traverse l'onde un peu plus tard. */
function* plans(from: number, hit: number): Generator<Plan> {
  for (const d of ALL) yield { first: d, then: d, turnAt: from, dashAt: -1 };
  for (let at = from; at < hit + AFTER; at += 3) {
    for (const d of DIRS) yield { first: d, then: d, turnAt: from, dashAt: at };
  }
  for (let at = from + 6; at < hit; at += 6) {
    for (const first of ALL) for (const then of DIRS) yield { first, then, turnAt: at, dashAt: -1 };
  }
  for (let at = from + 6; at < hit + AFTER; at += 6) {
    for (const first of ALL) for (const then of DIRS) yield { first, then, turnAt: at, dashAt: at };
  }
}

/** Ce que la pelle ajoute : renvoyer une braise, ou couper un coup, en marchant. */
function* swings(from: number, hit: number): Generator<Plan> {
  for (let swingAt = from; swingAt < hit; swingAt += 3) {
    for (const at of ['ember', 'foe'] as const) {
      for (const d of ALL) yield { first: d, then: d, turnAt: from, dashAt: -1, swingAt, at };
    }
  }
}

/** Comment, à partir du pas `from`, Alma pouvait ne prendre aucun coup : en bougeant, ou avec la pelle. */
export const escapeFrom = (replay: Replay, from: number): Way => {
  if (from >= replay.hit) return null;
  for (const plan of plans(from, replay.hit)) if (survives(replay, from, plan)) return 'move';
  for (const plan of swings(from, replay.hit)) if (survives(replay, from, plan)) return 'swing';
  return null;
};
