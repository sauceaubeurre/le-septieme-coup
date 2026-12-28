// Ce que l'on compte dans un combat, lu dans l'état et dans le journal.
import { STEPS_PER_SECOND } from '../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../src/core/index.ts';

export interface FightResult {
  seed: number; won: boolean; timeout: boolean; seconds: number;
  sevens: number; hits: number; salvos: number; returned: number; red: number;
  bossDamage: number; bossSeconds: number;
}

export const createTally = (t: Tuning, seed: number) => {
  let sevens = 0;
  let hits = 0;
  let salvos = 0;
  let returned = 0;
  let red = 0;
  let bossHp: number | null = null;
  let bossSteps = 0;
  return {
    add(before: GameState, after: GameState, events: readonly GameEvent[]): void {
      for (const e of events) {
        if (e.type === 'seventh') sevens++;
        else if (e.type === 'hurt') hits++;
        else if (e.type === 'recall') salvos++;
        else if (e.type === 'launch') {
          // La couleur ne change plus en vol ; une balle rentrée au même pas a déjà été remise à zéro.
          returned++;
          const now = after.balls[e.ball]!;
          if (now.state === 'return' ? now.red : before.balls[e.ball]!.red) red++;
        }
      }
      const boss = after.enemies.find((e) => e.kind === 'prelate');
      if (boss) {
        bossHp = Math.max(0, boss.hp);
        if (boss.hp > 0) bossSteps++;
      } else if (bossHp !== null) bossHp = 0;
    },
    result(end: GameState): FightResult {
      return {
        seed, won: end.status === 'won', timeout: end.status === 'play', seconds: end.step / STEPS_PER_SECOND,
        sevens, hits, salvos, returned, red,
        bossDamage: bossHp === null ? 0 : t.boss.hp - bossHp, bossSeconds: bossSteps / STEPS_PER_SECOND,
      };
    },
  };
};
