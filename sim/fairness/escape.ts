// Contre-épreuve : le moteur est rejoué avec d'autres gestes, pour savoir s'il existait une sortie.
import { step, TAU } from '../../src/core/index.ts';
import type { GameState, Input, Tuning } from '../../src/core/index.ts';

export interface Moment { state: GameState; input: Input }
/** `ring[pas % ring.length]` : l'état à ce pas et l'entrée qui lui a été appliquée. */
export interface Replay { ring: readonly (Moment | undefined)[]; hit: number; t: Tuning }

type Dir = readonly [number, number];
interface Plan { first: Dir; then: Dir; turnAt: number; dashAt: number }

const STILL: Dir = [0, 0];
const DIRS: readonly Dir[] = Array.from({ length: 16 }, (_, i) => [Math.cos((i * TAU) / 16), Math.sin((i * TAU) / 16)]);
const ALL: readonly Dir[] = [STILL, ...DIRS];
const AFTER = 30;

const survives = ({ ring, hit, t }: Replay, from: number, plan: Plan): boolean => {
  const size = ring.length;
  let s = ring[from % size]!.state;
  const held = { ...ring[(hit - 1) % size]!.input, dash: false, recall: false };
  for (let i = from; i < hit + AFTER; i++) {
    const base = i < hit ? ring[i % size]!.input : held;
    const [moveX, moveY] = i >= plan.turnAt ? plan.then : plan.first;
    const r = step(s, { ...base, moveX, moveY, dash: i === plan.dashAt }, t);
    if (r.events.some((e) => e.type === 'hurt')) return false;
    if (r.state.status !== 'play') return true;
    s = r.state;
  }
  return true;
};

/** Du plus simple au plus recherché : marcher, ruer, changer de direction, marcher puis ruer. */
function* plans(from: number, hit: number): Generator<Plan> {
  for (const d of ALL) yield { first: d, then: d, turnAt: from, dashAt: -1 };
  for (let at = from; at < hit; at += 3) {
    for (const d of DIRS) yield { first: d, then: d, turnAt: from, dashAt: at };
  }
  for (let at = from + 6; at < hit; at += 6) {
    for (const first of ALL) for (const then of DIRS) yield { first, then, turnAt: at, dashAt: -1 };
  }
  for (let at = from + 6; at < hit; at += 6) {
    for (const first of ALL) for (const then of DIRS) yield { first, then, turnAt: at, dashAt: at };
  }
}

/** Vrai si, en changeant de gestes à partir du pas `from`, Alma ne prend aucun coup. */
export const hasEscape = (replay: Replay, from: number): boolean => {
  if (from >= replay.hit) return false;
  for (const plan of plans(from, replay.hit)) if (survives(replay, from, plan)) return true;
  return false;
};
