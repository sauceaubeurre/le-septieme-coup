// Quand tombera chaque coup annoncé : le sifflement doit culminer à l'impact, même si le coup attend en route.
import type { Attack } from '../core/index.ts';

export interface Warning { attack: Attack; pan: number; /** Pas de combat où le coup part. */ due: number }
export interface Cue { attack: Attack; pan: number; seconds: number; tag: string }

/** La montée s'arrête juste avant le coup : 40 ms pour que l'impact s'entende seul. */
export const riseOf = (seconds: number): number => Math.max(0.05, seconds - 0.04);

export const createWarnings = () => {
  const live = new Map<number, Warning>();
  const cue = (enemy: number, w: Warning, clock: number): Cue =>
    ({ attack: w.attack, pan: w.pan, seconds: Math.max(0, w.due - clock) / 60, tag: `warn-${enemy}` });
  return {
    announce(enemy: number, attack: Attack, steps: number, clock: number, pan: number): Cue {
      const w = { attack, pan, due: clock + steps };
      live.set(enemy, w);
      return cue(enemy, w, clock);
    },
    /** Le coup attend `steps` pas de plus : ce qu'il faut rejouer, ou rien. */
    wait(enemy: number, steps: number, clock: number): Cue | null {
      const w = live.get(enemy);
      if (!w) return null;
      w.due += steps;
      return cue(enemy, w, clock);
    },
    due: (enemy: number): number | undefined => live.get(enemy)?.due,
    reset(): void { live.clear(); },
  };
};
