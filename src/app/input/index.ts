// Réunit clavier-souris et manette : le dernier appareil utilisé commande la visée.
import type { GameState, Input, Tuning } from '../../core/index.ts';
import { createGamepad } from './gamepad.ts';
import { createKeyboard } from './keyboard.ts';

export const createInput = (canvas: HTMLCanvasElement) => {
  const keyboard = createKeyboard(canvas);
  const gamepad = createGamepad();
  let device: 'keyboard' | 'gamepad' = 'keyboard';
  let aim = 0;

  return {
    get device() { return device; },
    rumble: gamepad.rumble,
    flush: keyboard.flush,
    read(state: GameState, aimAssist: boolean, ball: Tuning['ball']): { input: Input; start: boolean; confirm: boolean } {
      const k = keyboard.read(state.alma);
      const g = gamepad.read(state, aimAssist, ball);
      if (g?.used) device = 'gamepad';
      else if (keyboard.active() || k.dash || k.recall || k.shovel) device = 'keyboard';
      const main = device === 'gamepad' && g ? g : k;
      aim = main.aim ?? aim;
      return {
        input: {
          moveX: main.moveX, moveY: main.moveY, aim, fire: main.fire,
          dash: k.dash || (g?.dash ?? false), recall: k.recall || (g?.recall ?? false), preview: main.preview,
          shovel: k.shovel || (g?.shovel ?? false),
        },
        start: g?.start ?? false,
        confirm: g?.confirm ?? false,
      };
    },
  };
};
export type InputSource = ReturnType<typeof createInput>;
