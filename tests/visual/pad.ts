// Une manette virtuelle : un robot de `sim/` joue dans le navigateur par la même porte qu'un joueur.
import type { Page } from '@playwright/test';
import type { GameEvent, GameState } from '../../src/core/index.ts';

interface Button { pressed: boolean; touched: boolean; value: number }
interface VirtualPad { axes: number[]; buttons: Button[] }
declare global {
  interface Window { robotPad?: VirtualPad }
}

/** Avant le chargement : `navigator.getGamepads` rend la manette virtuelle. */
export const addPad = (page: Page): Promise<unknown> => page.addInitScript(() => {
  const pad = {
    id: 'robot', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0],
    buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })), vibrationActuator: null,
  };
  window.robotPad = pad;
  navigator.getGamepads = () => [pad as unknown as Gamepad];
});

/** Lance le robot : à chaque image, il lit l'état, déduit ce qu'il a vu, et bouge la manette. */
export const drive = (page: Page, bot: string, seed: number): Promise<void> => page.evaluate(async ([name, n]) => {
  const paths = ['/sim/bots/index.ts', '/sim/bots/profiles.ts', '/src/core/index.ts'];
  const { createBot } = (await import(/* @vite-ignore */ paths[0]!)) as typeof import('../../sim/bots/index.ts');
  const { profile } = (await import(/* @vite-ignore */ paths[1]!)) as typeof import('../../sim/bots/profiles.ts');
  const { DEFAULT_TUNING } = (await import(/* @vite-ignore */ paths[2]!)) as typeof import('../../src/core/index.ts');
  const player = createBot(profile(name), n, DEFAULT_TUNING);
  let before: GameState | null = null;
  const seen = (s: GameState): GameEvent[] => {
    const events: GameEvent[] = [];
    if (!before) return events;
    for (const e of s.enemies) {
      const old = before.enemies.find((x) => x.id === e.id);
      if (e.phase !== 'tele' || (old?.phase === 'tele' && old.time <= e.time)) continue;
      events.push({ type: 'telegraph', enemy: e.id, attack: e.attack, steps: e.duration, x: e.x, y: e.y });
    }
    s.balls.forEach((b, i) => {
      if (before!.balls[i]!.state === 'chamber' && b.state !== 'chamber') events.push({ type: 'shot', ball: i, angle: 0, x: b.x, y: b.y });
    });
    if (!before.salvo && s.salvo) events.push({ type: 'recall', balls: s.salvo.balls.length });
    return events;
  };
  const press = (i: number, on: boolean): void => { window.robotPad!.buttons[i]!.value = on ? 1 : 0; };
  const tap = (i: number, on: boolean): void => press(i, on && window.robotPad!.buttons[i]!.value === 0);
  const think = (): void => {
    const s = window.septieme!.state() as GameState;
    if (s.status === 'play' && s !== before) {
      const input = player.act(s, seen(s));
      window.robotPad!.axes = [input.moveX, input.moveY, Math.cos(input.aim), Math.sin(input.aim)];
      press(7, input.fire);
      tap(5, input.dash);
      tap(6, input.recall);
      before = s;
    }
    requestAnimationFrame(think);
  };
  requestAnimationFrame(think);
}, [bot, seed] as const);
