// Ce que le Milestone 2 fait dans un combat : chaque élément, compté dans le journal.
import { angleDiff, dist } from '../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../src/core/index.ts';
import { createAnnals } from './fairness/cause.ts';

export const COUNTS = ['swings', 'shoves', 'reflects', 'burns', 'tolls', 'raised', 'tosses', 'chills', 'grazes', 'heals',
  'ringerKills', 'thuriferKills', 'mends', 'clouds', 'bursts', 'guardKills', 'recruits', 'departed',
  'nearSpawns', 'outSpawns'] as const;
export type Count = (typeof COUNTS)[number];

export interface M2Result {
  counts: Record<Count, number>;
  /** La phase la plus avancée du Prélat (0 s'il n'est pas venu). */
  stage: number;
  /** Coups reçus par auteur, et l'auteur du coup fatal. */
  causes: Record<string, number>; fatal: string | null;
  /** Pas de combat (gels exclus) entre deux blessures successives. */
  gaps: number[];
  /** Pas, Prélat vivant, puis pas où Alma était réellement dans son dos (120°, 260 px). */
  bossSteps: number; backSteps: number;
  maxCrowd: number; maxAttackers: number;
  /** La foule au plus, avant le sifflet. */
  calmCrowd: number;
}

export const createM2Tally = (t: Tuning) => {
  const annals = createAnnals(t);
  const counts = Object.fromEntries(COUNTS.map((k) => [k, 0])) as Record<Count, number>;
  const out: M2Result = { counts, stage: 0, causes: {}, fatal: null, gaps: [], bossSteps: 0, backSteps: 0, maxCrowd: 0, maxAttackers: 0, calmCrowd: 0 };
  // Les vagues entrent avant qu'Alma bouge, la cloche et l'escorte après : on juge contre ses deux places.
  const near = (e: { x: number; y: number }, ...states: GameState[]): boolean =>
    states.every((s) => dist(e.x, e.y, s.alma.x, s.alma.y) < t.waves.clear - 1.5);
  /** Les pénitents disparus sans mourir : ils viennent de revêtir l'armure. */
  const recruited = (before: GameState, after: GameState, events: readonly GameEvent[]): GameState['enemies'] =>
    before.enemies.filter((f) => f.kind === 'penitent' && f.hp > 0 && !after.enemies.some((g) => g.id === f.id)
      && !events.some((e) => e.type === 'kill' && e.enemy === f.id));
  const count = (e: GameEvent, before: GameState, after: GameState, gone: GameState['enemies']): void => {
    if (e.type === 'swing') counts.swings++;
    else if (e.type === 'shove') counts.shoves++;
    else if (e.type === 'reflect') counts.reflects++;
    else if (e.type === 'burn') counts.burns++;
    else if (e.type === 'chill') counts.chills++;
    else if (e.type === 'nearMiss') counts.grazes++;
    else if (e.type === 'heal') counts.heals++;
    else if (e.type === 'telegraph' && e.attack === 'toll') counts.tolls++;
    else if (e.type === 'telegraph' && e.attack === 'ember') counts.tosses++;
    else if (e.type === 'kill' && e.kind === 'ringer') counts.ringerKills++;
    else if (e.type === 'kill' && e.kind === 'thurifer') counts.thuriferKills++;
    else if (e.type === 'mend') counts.mends++;
    else if (e.type === 'cloud') counts.clouds++;
    else if (e.type === 'strike' && e.attack === 'burst') counts.bursts++;
    else if (e.type === 'departed') counts.departed++;
    else if (e.type === 'kill' && before.enemies.some((f) => f.id === e.enemy && f.guard !== 0)) counts.guardKills++;
    else if (e.type === 'spawn') {
      if (e.raised) counts.raised++;
      // Une armure prise sur place n'est pas une apparition, même si la pelle poussait le pénitent au même pas.
      const took = e.kind === 'shield' && gone.some((f) => dist(f.x, f.y, e.x, e.y) < 20);
      if (took) counts.recruits++;
      else if (near(e, before, after)) counts.nearSpawns++;
      if (e.x < 0 || e.x > t.arena.width || e.y < 0 || e.y > t.arena.height) counts.outSpawns++;
    }
  };
  let lastHurt = -1;
  return {
    add(before: GameState, after: GameState, events: readonly GameEvent[]): void {
      annals.note(before, after, events);
      const gone = recruited(before, after, events);
      for (const e of events) count(e, before, after, gone);
      if (events.some((e) => e.type === 'hurt')) {
        if (lastHurt >= 0) out.gaps.push(after.clock - lastHurt);
        lastHurt = after.clock;
        const label = annals.find(before, after, events)?.label ?? '?';
        out.causes[label] = (out.causes[label] ?? 0) + 1;
        if (after.status === 'lost') out.fatal = label;
      }
      annals.settle(after.rings.length);
      const boss = after.enemies.find((e) => e.kind === 'prelate' && e.hp > 0);
      if (boss) {
        const a = after.alma;
        out.bossSteps++;
        const off = Math.abs(angleDiff(Math.atan2(a.y - boss.y, a.x - boss.x), boss.facing));
        if (off >= t.boss.behindArc && dist(a.x, a.y, boss.x, boss.y) < t.boss.behindRange) out.backSteps++;
      }
      let alive = 0;
      let attacking = 0;
      for (const e of after.enemies) {
        if (e.hp <= 0) continue;
        alive++;
        if (e.kind === 'prelate') out.stage = Math.max(out.stage, e.stage);
        else if (e.kind !== 'ringer' && (e.phase === 'tele' || e.phase === 'act')) attacking++;
      }
      out.maxCrowd = Math.max(out.maxCrowd, alive);
      if (after.clock < t.waves.whistleAt) out.calmCrowd = Math.max(out.calmCrowd, alive);
      out.maxAttackers = Math.max(out.maxAttackers, attacking);
    },
    result: (): M2Result => out,
  };
};
