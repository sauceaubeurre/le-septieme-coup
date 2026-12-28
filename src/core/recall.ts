// Le rappel : une salve part, une balle toutes les 50 ms.
import type { GameEvent } from './events.ts';
import { returnStep } from './flight.ts';
import type { Segment } from './flight.ts';
import type { Tuning } from './tuning.ts';
import type { Ball, GameState } from './types.ts';

export type Flight = Segment & { ball: Ball };

export const startRecall = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  const planted = s.balls.filter((b) => b.state === 'planted').sort((p, q) => p.order - q.order);
  const auto = t.rules.emptyAutoRecall && s.balls.every((b) => b.state === 'planted');
  if ((s.alma.recallBuffer === 0 && !auto) || s.salvo || planted.length === 0) return;
  s.alma.recallBuffer = 0;
  s.salvo = {
    time: 0, balls: planted.map((b) => b.id), left: planted.length, first: false, froze: false, best: 0,
    targetX: s.alma.x, targetY: s.alma.y,
  };
  for (const b of planted) {
    b.state = 'return';
    b.hit = [];
  }
  ev.push({ type: 'recall', balls: planted.length });
};

/** Avance les balles rappelées et rend leurs trajets du pas. */
export const flyBack = (s: GameState, t: Tuning, ev: GameEvent[]): Flight[] => {
  const v = s.salvo;
  if (!v) return [];
  const target = t.rules.returnsFollow ? s.alma : { x: v.targetX, y: v.targetY };
  const flights: Flight[] = [];
  v.balls.forEach((id, index) => {
    const b = s.balls[id];
    if (!b || b.state !== 'return' || v.time < index * t.ball.stagger) return;
    if (v.time === index * t.ball.stagger) ev.push({ type: 'launch', ball: b.id, index, x: b.x, y: b.y });
    const seg = returnStep(b, target, t);
    b.x = seg.toX;
    b.y = seg.toY;
    flights.push({ ...seg, ball: b });
  });
  v.time++;
  return flights;
};
