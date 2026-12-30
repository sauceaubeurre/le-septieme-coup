// Manette (disposition standard) : sticks, RT tire, LT montre puis rappelle, RB ou A : ruée, LB ou X : pelle.
import { angleDiff, clamp, sweptReach } from '../../core/index.ts';
import type { GameState, Tuning } from '../../core/index.ts';
import { stickAngle } from '../../render/projection.ts';
import type { RawInput } from './keyboard.ts';

const DEAD = 0.18;

const stick = (x: number, y: number): [number, number] => {
  const len = Math.hypot(x, y);
  if (len < DEAD) return [0, 0];
  const k = clamp((len - DEAD) / (1 - DEAD), 0, 1) / len;
  return [x * k, y * k];
};

/** Aide à la visée : à moins de 6°, le tir glisse vers l'ennemi. Un tir qui touche déjà reste où il est. */
export const assist = (aim: number, state: GameState, range: number, outReach: number): number => {
  const { x, y } = state.alma;
  const [ex, ey] = [x + Math.cos(aim) * range, y + Math.sin(aim) * range];
  if (state.enemies.some((e) => e.hp > 0 && sweptReach(e, x, y, ex, ey) <= e.radius + outReach)) return aim;
  let best = aim;
  let gap = (6 * Math.PI) / 180;
  for (const e of state.enemies) {
    const to = Math.atan2(e.y - state.alma.y, e.x - state.alma.x);
    const d = Math.abs(angleDiff(to, aim));
    if (e.hp > 0 && d < gap) { gap = d; best = to; }
  }
  return best;
};

export const createGamepad = () => {
  const held = { dash: false, recall: false, start: false, pressed: false, shovel: false };
  let lastAim = 0;
  const pad = (): Gamepad | null => [...navigator.getGamepads()].find((g) => g?.connected) ?? null;

  return {
    read(state: GameState, aimAssist: boolean, t: Tuning['ball']): (RawInput & { start: boolean; confirm: boolean; used: boolean }) | null {
      const g = pad();
      if (!g) return null;
      const down = (i: number, min = 0.5): boolean => (g.buttons[i]?.value ?? 0) > min;
      const [mx, my] = stick(g.axes[0] ?? 0, g.axes[1] ?? 0);
      const [rx, ry] = stick(g.axes[2] ?? 0, g.axes[3] ?? 0);
      // Sans stick droit, on vise là où l'on marche.
      if (rx || ry) lastAim = stickAngle(rx, ry);
      else if (mx || my) lastAim = Math.atan2(my, mx);
      const dash = down(5) || down(0);
      const recall = down(6, 0.3);
      const start = down(9);
      const fire = down(7, 0.3);
      const shovel = down(4) || down(2);
      const pressed = down(0) || start;
      const out = {
        moveX: mx, moveY: my, aim: aimAssist ? assist(lastAim, state, t.range, t.outReach) : lastAim,
        fire, preview: recall, dash: dash && !held.dash, recall: !recall && held.recall, shovel: shovel && !held.shovel,
        start: start && !held.start, confirm: pressed && !held.pressed,
        used: Boolean(mx || my || rx || ry || fire || recall || dash || shovel),
      };
      Object.assign(held, { dash, recall, start, pressed, shovel });
      return out;
    },
    rumble(strong: number, ms: number): void {
      void pad()?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: strong / 2 });
    },
  };
};
