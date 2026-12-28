// Jouer un moment à l'horloge arrêtée : poser, laisser finir le fondu, libérer, avancer image par image.
import type { Page } from '@playwright/test';
import type { Attack, GameState } from '../../src/core/index.ts';
import { onScreen, stageM2 } from './scenes-m2.ts';
import type { SceneM2 } from './scenes-m2.ts';
import { open, run, SIZES, start, state } from './support.ts';
import type { Size } from './support.ts';

export const begin = async (page: Page, size: Size): Promise<void> => {
  await open(page, size);
  await run(page, 100);
  // Sans cet arrêt, l'horloge simulée continue d'avancer pendant les captures : l'instant ne serait pas figé.
  await page.clock.pauseAt(new Date('2027-01-01T00:00:30Z'));
  await start(page, 7);
  await stageM2(page, { foes: [] });
};

/** Pose au repos et laisse finir le fondu d'entrée. */
export const settle = async (page: Page, scene: SceneM2): Promise<void> => {
  await stageM2(page, scene);
  await run(page, 400);
};

/** Libère les ennemis posés ; `attacks` : rang, coup, pas restants avant qu'il parte. */
export const release = (page: Page, attacks: [number, Attack, number, number][] = []): Promise<void> => page.evaluate((list) => {
  const s = window.septieme!.state() as GameState;
  for (const e of s.enemies) e.stun = 0;
  for (const [i, attack, duration, left] of list) {
    Object.assign(s.enemies[i]!, { attack, phase: 'tele', duration, time: duration - left });
  }
}, attacks);

/** Avance image par image jusqu'à ce que l'état dise oui (3 s au plus). */
export const until = async (page: Page, done: (s: GameState) => boolean): Promise<void> => {
  for (let i = 0; i < 180; i++) {
    if (done(await state(page))) return;
    await run(page, 16);
  }
  throw new Error('moment jamais atteint');
};

export const point = async (page: Page, size: Size, x: number, y: number): Promise<void> => {
  await page.mouse.move(...onScreen(SIZES[size].width, SIZES[size].height, x, y));
};
