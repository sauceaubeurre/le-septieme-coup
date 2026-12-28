// Recul du tir, penchant du rappel, secousses : en px de vue, jamais sur l'interface.
import { advance, spring, STEP } from './springs.ts';

export const createCamera = () => {
  const kick = { x: spring(), y: spring() };
  const lean = { x: spring(), y: spring() };
  let trauma = 0;
  let time = 0;

  return {
    /** Recul de quelques px, qui revient tout seul. */
    recoil(dx: number, dy: number): void { kick.x.x = dx; kick.y.x = dy; kick.x.v = 0; kick.y.v = 0; },
    /** Le décor penche tant que la salve vole, puis se redresse. */
    pull(dx: number, dy: number): void { lean.x.target = dx; lean.y.target = dy; },
    /** 0..1 : un coup léger 0,2 ; un Septième Coup 0,9. */
    shake(amount: number): void { trauma = Math.min(1, trauma + amount); },
    step(): void {
      for (const s of [kick.x, kick.y]) advance(s, 900, 42);
      for (const s of [lean.x, lean.y]) advance(s, 260, 26);
      trauma = Math.max(0, trauma - STEP * 2.2);
      time += STEP;
    },
    offset(strength: number): [number, number] {
      const power = trauma * trauma * 11;
      const x = Math.sin(time * 96) * 0.7 + Math.sin(time * 151 + 1.7) * 0.3;
      const y = Math.sin(time * 113 + 0.6) * 0.7 + Math.sin(time * 173) * 0.3;
      return [(kick.x.x + lean.x.x + x * power) * strength, (kick.y.x + lean.y.x + y * power) * strength];
    },
    reset(): void {
      trauma = 0;
      for (const s of [kick.x, kick.y, lean.x, lean.y]) Object.assign(s, spring());
    },
  };
};
export type Camera = ReturnType<typeof createCamera>;
